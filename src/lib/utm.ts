/**
 * Manejo de parámetros UTM para las landings de campaña.
 *
 * - Se leen de la URL de entrada (primer click del anuncio).
 * - Se guardan en sessionStorage para que sobrevivan a la navegación interna.
 * - Se reinyectan en los enlaces internos y en el mensaje de WhatsApp.
 */

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

const STORAGE_KEY = "brds_utm";
const ENTRY_KEY = "brds_entry";
const token = (value: string | null) => value && /^[a-zA-Z0-9._~-]{1,80}$/.test(value) ? value : undefined;
export type Entry = { landing: string; referrer?: string };
export function getEntry(): Entry | undefined {
  if (!isBrowser()) return;
  try {
    const cached = JSON.parse(window.sessionStorage.getItem(ENTRY_KEY) || "null") as Entry | null;
    if (cached && /^\/[a-zA-Z0-9/_-]{0,150}$/.test(cached.landing) &&
        (!cached.referrer || /^[a-zA-Z0-9.-]{1,100}$/.test(cached.referrer))) return cached;
  } catch { /* storage restricted */ }
  const landing = /^\/[a-zA-Z0-9/_-]{0,150}$/.test(window.location.pathname) ? window.location.pathname : "/";
  let referrer: string | undefined;
  try {
    const source = new URL(document.referrer);
    if (source.origin !== window.location.origin && /^https?:$/.test(source.protocol) &&
        /^[a-zA-Z0-9.-]{1,100}$/.test(source.hostname)) referrer = source.hostname;
  } catch { /* direct visit */ }
  const entry = { landing, referrer };
  try { window.sessionStorage.setItem(ENTRY_KEY, JSON.stringify(entry)); } catch { /* storage restricted */ }
  return entry;
}
export function formatEntryRef(): string {
  const entry = getEntry();
  return [formatUtmRef(), entry?.referrer, entry?.landing].filter(Boolean).join(" | ");
}


const isBrowser = () => typeof window !== "undefined";

/** Lee los UTM presentes en un query string (por defecto, el de la URL actual). */
export function readUtmFromSearch(search?: string): UtmParams {
  if (!isBrowser() && search === undefined) return {};
  const out: UtmParams = {};
  try {
    const params = new URLSearchParams(search ?? window.location.search);
    for (const key of UTM_KEYS) {
      const value = token(params.get(key));
      if (value) out[key] = value;
    }
  } catch {
    // querystring inválido: se ignora
  }
  return out;
}

function readStoredUtm(): UtmParams {
  if (!isBrowser()) return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as UtmParams;
    const out: UtmParams = {};
    for (const key of UTM_KEYS) {
      const value = parsed?.[key];
      if (typeof value === "string" && token(value)) out[key] = value;
    }
    return out;
  } catch {
    return {};
  }
}

/**
 * Combina los UTM de la URL con los ya guardados y persiste el resultado.
 * Los de la URL actual tienen prioridad (click más reciente del anuncio).
 */
export function captureUtm(): UtmParams {
  getEntry();
  const incoming = readUtmFromSearch();
  const merged: UtmParams = Object.keys(incoming).length ? incoming : readStoredUtm();
  if (isBrowser() && Object.keys(merged).length > 0) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // modo privado / storage lleno: seguimos sin persistir
    }
  }
  return merged;
}

/** UTM vigentes (URL + almacenados). */
export function getUtm(): UtmParams {
  const incoming = readUtmFromSearch();
  return Object.keys(incoming).length ? incoming : readStoredUtm();
}

/** Agrega los UTM vigentes a una ruta interna, sin duplicarlos. */
export function withUtm(path: string): string {
  const utm = getUtm();
  const entries = Object.entries(utm).filter(([, v]) => Boolean(v));
  if (entries.length === 0) return path;

  const [route, hash] = path.split("#");
  const [base, existingQuery = ""] = route.split("?");
  const params = new URLSearchParams(existingQuery);
  for (const [key, value] of entries) {
    if (!params.has(key)) params.set(key, value as string);
  }
  const query = params.toString();
  return (query ? `${base}?${query}` : base) + (hash ? `#${hash}` : "");
}

/**
 * Referencia compacta del origen para adjuntar al mensaje de WhatsApp.
 *
 * Se usan solo los valores, sin los nombres de los parámetros: el mensaje lo
 * lee el propio cliente antes de enviarlo, así que debe parecer un código de
 * referencia y no una traza técnica.
 * Ejemplo: "ig/social/link_in_bio".
 */
export function formatUtmRef(utm: UtmParams = getUtm()): string {
  return UTM_KEYS.map((key) => utm[key])
    .filter(Boolean)
    .join("/");
}
