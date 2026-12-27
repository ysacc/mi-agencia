/** Public commercial video metadata. Only approved records go into public/videos/catalog.json. */
export const VIDEO_LANGUAGES = {
  "es-PE": "Español",
  es: "Español",
  en: "English",
  de: "Deutsch",
} as const;

export type VideoLanguage = keyof typeof VIDEO_LANGUAGES;
export interface CommercialVideo {
  id: string;
  title: string;
  description: string;
  language: VideoLanguage;
  videoUrl: string;
  posterUrl?: string;
  captionsUrl?: string;
  publishedAt: string;
}
const formats = { video: /\.(mp4|webm)$/i, poster: /\.(png|jpe?g|webp|avif)$/i, captions: /\.vtt$/i };
type MediaKind = keyof typeof formats;

export function validateMediaUrl(value: unknown, kind: MediaKind): string {
  if (typeof value !== "string" || value.length > 2048 || !value.trim()) throw new Error("URL de recurso inválida");
  const input = value.trim();
  // Only direct media resources; no embed HTML, credentials, protocol-relative or signed/private links.
  if (input.startsWith("/")) {
    const allowedPath = kind === "poster" ? /^\/(videos|images)\/[a-zA-Z0-9._-]+$/ : /^\/videos\/[a-zA-Z0-9._-]+$/;
    if (!allowedPath.test(input) || input.includes("..") || !formats[kind].test(input)) throw new Error("Ruta del recurso inválida");
    return input;
  }
  let url: URL;
  try { url = new URL(input); } catch { throw new Error("URL de recurso inválida"); }
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || !formats[kind].test(url.pathname)) {
    throw new Error("Usa una URL HTTPS pública y directa del archivo sin parámetros");
  }
  return url.href;
}

function requiredText(value: unknown, max: number, label: string) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > max) throw new Error(label + " inválido");
  return value.trim();
}

export function validateVideo(input: unknown): CommercialVideo {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Video inválido");
  const item = input as Record<string, unknown>;
  const id = requiredText(item.id, 64, "Identificador");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error("Identificador inválido");
  const language = item.language;
  if (typeof language !== "string" || !Object.prototype.hasOwnProperty.call(VIDEO_LANGUAGES, language)) throw new Error("Idioma inválido");
  const publishedAt = requiredText(item.publishedAt, 32, "Fecha");
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(publishedAt) || Number.isNaN(Date.parse(publishedAt))) throw new Error("Fecha de publicación inválida");
  return {
    id,
    title: requiredText(item.title, 100, "Título"),
    description: requiredText(item.description, 400, "Descripción"),
    language: language as VideoLanguage,
    videoUrl: validateMediaUrl(item.videoUrl, "video"),
    ...(item.posterUrl ? { posterUrl: validateMediaUrl(item.posterUrl, "poster") } : {}),
    ...(item.captionsUrl ? { captionsUrl: validateMediaUrl(item.captionsUrl, "captions") } : {}),
    publishedAt,
  };
}

export function parseVideoCatalog(value: unknown): CommercialVideo[] {
  if (!Array.isArray(value) || value.length > 100) throw new Error("Catálogo inválido");
  const records = value.map(validateVideo);
  if (new Set(records.map((item) => item.id)).size !== records.length) throw new Error("Identificadores duplicados");
  return records.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
}
