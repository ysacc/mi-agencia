// Localized metadata only. All home page content is rendered from the same
// React App.tsx and shares the original component tree, interactions and assets.
const domain = "https://brdigitalsystem.online";
const metadata = {
  en: {
    title: "Web design and software development from Peru",
    description: "Responsive business websites, online stores, Figma to React and custom software. Explore published projects and request an estimate from BR Digital System.",
    locale: "en_US"
  },
  de: {
    title: "Webdesign und Softwareentwicklung aus Peru",
    description: "Responsive Unternehmenswebseiten, Online-Shops, Figma zu React und individuelle Software. Entdecken Sie veröffentlichte Projekte und fragen Sie ein Angebot an.",
    locale: "de_DE"
  }
};
const esc = s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
export const localizedRoutes=["/en","/de"];
export const alternates=[["es-PE","/"],["en","/en"],["de","/de"],["x-default","/"]].map(([locale,path])=>`<link rel="alternate" hreflang="${locale}" href="${domain+path}">`).join("");
export function localizedHomeHead(lang) {
  const info=metadata[lang], path="/"+lang, title=info.title+" | BR Digital System";
  return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${esc(title)}</title><meta name="description" content="${esc(info.description)}"><link rel="canonical" href="${domain+path}">${alternates}<meta name="robots" content="index, follow, max-image-preview:large"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(info.description)}"><meta property="og:url" content="${domain+path}"><meta property="og:locale" content="${info.locale}"><meta property="og:image" content="${domain}/images/logo-og.jpg"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(info.description)}"><meta name="twitter:image" content="${domain}/images/logo-og.jpg"><link rel="icon" href="/images/favicon-192.png">`;
}
