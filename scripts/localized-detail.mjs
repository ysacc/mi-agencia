// Stable path mappings for all 14 details. SEO details share an identical
// HTML template across Spanish, English and German.
import { seoPages, seoTranslations, caseScreenshots } from "./seo-pages.mjs";
const domain="https://brdigitalsystem.online";
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const pages=[
["/web-para-negocios","business-websites","unternehmenswebseiten",["Business website design","A clear, responsive presence for your business. Present your services, contact details and a compelling route to enquiry.","A first launch","Choose one page with the sections that matter most. We review your text, branding and customer contact flow before deciding the scope.","SEO and delivery","Responsive layout, initial technical SEO and contact links are included according to plan; hosting and maintenance are separate."],["Webdesign für Unternehmen","Ein klarer, responsiver Webauftritt für Ihr Unternehmen. Präsentieren Sie Leistungen, Kontaktdaten und einen einfachen Weg zur Anfrage.","Der erste Start","Wählen Sie eine Seite mit den wichtigsten Abschnitten. Vor der Festlegung des Umfangs prüfen wir Texte, Marke und Kontaktablauf.","SEO und Lieferung","Responsive Darstellung, initiale technische SEO und Kontaktdaten gemäß Paket; Hosting und Wartung separat." ]],
["/tienda-online","online-stores","online-shops",["Online stores and digital catalogues","Make products easy to find, compare and enquire about on desktop and mobile.","Catalogue and order flow","Decide product categories, variants, stock, delivery areas and which information customers need before buying.","Integrations and payments","Payment gateways, inventory management, delivery and admin panels require separate scoping and testing."],["Online-Shops und digitale Kataloge","Produkte auf Mobilgeräten und Desktop einfach finden, vergleichen und anfragen.","Katalog und Bestellablauf","Definieren Sie Kategorien, Varianten, Bestand, Liefergebiete und benötigte Kundeninformationen.","Integrationen und Zahlungen","Zahlungsanbieter, Lagerverwaltung, Lieferung und Verwaltungsoberflächen werden separat geplant und getestet."]],
["/sistemas-a-medida","custom-software","individuelle-software",["Custom software and automation","Build software that fits your team's workflow, with clear milestones and agreed requirements.","Start with a useful module","We review your process, existing tools, access permissions and integration requirements. Start with one dashboard, API or workflow.","Delivery and maintenance","Define acceptance criteria, tests, source code and deployment arrangements before implementation. Hosting and ongoing support are agreed separately."],["Individuelle Software und Automatisierung","Software passend zu Ihren Arbeitsabläufen, mit klaren Meilensteinen und vereinbarten Anforderungen.","Mit einem sinnvollen Modul beginnen","Wir prüfen Prozesse, vorhandene Werkzeuge, Zugriffsrechte und Integrationen. Beginnen Sie mit einem Dashboard, einer API oder einem Workflow.","Lieferung und Wartung","Abnahmekriterien, Tests, Quellcode und Bereitstellung werden vor Umsetzung vereinbart. Hosting und laufender Support separat."]],
["/desarrollo-figma-react","figma-to-react","figma-zu-react"],
["/carta-digital-restaurantes","restaurant-qr-menu","restaurant-qr-speisekarte"],
["/web-para-servicios-y-reservas","service-booking-websites","webseiten-dienstleistungen-termine"],
["/casos/miel-y-vainilla","projects/miel-y-vainilla","projekte/miel-y-vainilla"],
["/casos/academy","projects/academy","projekte/academy"],
["/casos/hogar-en-calma","projects/limpiago","projekte/limpiago"],
["/casos/rusbe-nails","projects/rusbe-nails","projekte/rusbe-nails"],
["/casos/nexodistrito","projects/nexodistrito","projekte/nexodistrito"],
["/web-para-pastelerias","bakery-websites","konditorei-webseiten"],
["/web-para-salones-de-belleza","beauty-salon-websites","kosmetikstudio-webseiten"],
["/web-para-inmobiliarias","real-estate-websites","immobilien-webseiten"]
];
const ui = {
  es: {
    code: "es-PE", locale: "es_PE", home: "Inicio", nav: "Navegación",
    services: "Servicios", cases: "Casos", contact: "Contacto",
    project: "PROYECTO PUBLICADO", solutions: "SOLUCIONES BR · PERÚ",
    quote: "Solicitar cotización por WhatsApp", visit: "Ver proyecto publicado",
    viewCases: "Ver proyectos reales", quoteTitle: "¿Quieres cotizar tu proyecto?",
    quoteText: "Comparte tu necesidad y plazo. Confirmamos alcance, disponibilidad y presupuesto antes de iniciar.",
    chat: "Conversar por WhatsApp", related: "También te puede interesar",
    footer: "Desarrollo web en Perú", greeting: "Hola BR Digital System, quisiera una cotización. Llegué desde: ",
    screenshot: "Captura real del sitio publicado", screenshotAlt: "Captura de pantalla de la página de inicio pública de"
  },
  en: {
    code: "en", locale: "en_US", home: "Home", nav: "Navigation",
    services: "Services", cases: "Projects", contact: "Contact",
    project: "PUBLISHED PROJECT", solutions: "BR SOLUTIONS · PERU",
    quote: "Request a quote on WhatsApp", visit: "View published project",
    viewCases: "View real projects", quoteTitle: "Would you like a quote for your project?",
    quoteText: "Tell us your requirements and preferred timeline. We confirm scope, availability and budget before starting.",
    chat: "Chat on WhatsApp", related: "You may also be interested in",
    footer: "Web development from Peru", greeting: "Hello BR Digital System, I would like a quote. I arrived from: ",
    screenshot: "Real screenshot of the published website", screenshotAlt: "Screenshot of the public homepage of"
  },
  de: {
    code: "de", locale: "de_DE", home: "Startseite", nav: "Navigation",
    services: "Leistungen", cases: "Projekte", contact: "Kontakt",
    project: "VERÖFFENTLICHTES PROJEKT", solutions: "BR-LÖSUNGEN · PERU",
    quote: "Angebot per WhatsApp anfragen", visit: "Veröffentlichtes Projekt ansehen",
    viewCases: "Echte Projekte ansehen", quoteTitle: "Möchten Sie ein Angebot für Ihr Projekt?",
    quoteText: "Teilen Sie uns Ihre Anforderungen und den gewünschten Zeitrahmen mit. Wir bestätigen Umfang, Verfügbarkeit und Budget vor Projektbeginn.",
    chat: "Über WhatsApp schreiben", related: "Das könnte Sie auch interessieren",
    footer: "Webentwicklung aus Peru", greeting: "Hallo BR Digital System, ich möchte ein Angebot anfragen. Ich komme von: ",
    screenshot: "Echter Screenshot der veröffentlichten Website", screenshotAlt: "Screenshot der öffentlichen Startseite von"
  }
};

function homeFor(lang) {
  return lang === "es" ? "/" : "/" + lang;
}

export function localizedDetailPath(es, lang) {
  if (lang === "es") return es;
  if (es === "/") return homeFor(lang);
  if (es.startsWith("/#")) return homeFor(lang) + es.slice(1);
  const item = pages.find(p => p[0] === es);
  if (!item) throw new Error("Missing localized route for " + es);
  return "/" + lang + "/" + item[lang === "en" ? 1 : 2];
}

export function detailAlternates(es) {
  if (!pages.some(p=>p[0]===es)) return "";
  return [["es-PE", es], ["en", localizedDetailPath(es, "en")],
    ["de", localizedDetailPath(es, "de")], ["x-default", es]]
    .map(([code, route])=>`<link rel="alternate" hreflang="${code}" href="${domain+route}">`).join("");
}

function pageFor(page, lang) {
  if (lang === "es") return page;
  const translation = seoTranslations[page.path]?.[lang];
  if (!translation) throw new Error("Missing detail translation " + page.path + " " + lang);
  const [title, heading, intro, sections, links] = translation;
  if (sections.length !== page.sections.length || links.length !== page.links.length) {
    throw new Error("Incomplete detail translation " + page.path + " " + lang);
  }
  return { ...page, title, heading, intro, sections,
    links: page.links.map(([, path], i) => [links[i], path]) };
}

function realScreenshot(page, x) {
  const screenshot = caseScreenshots[page.path];
  if (!screenshot) return "";
  const [src, brand] = screenshot;
  return `<figure class="wrap card"><img src="${esc(src)}" width="1849" height="886" alt="${esc(x.screenshotAlt+" "+brand)}" style="display:block;width:100%;height:auto;border-radius:12px" loading="lazy" decoding="async"><figcaption>${esc(x.screenshot+" · "+brand)}</figcaption></figure>`;
}

function renderDetail(page, lang) {
  const x = ui[lang];
  const home = homeFor(lang);
  const path = localizedDetailPath(page.path, lang);
  const url = domain+path;
  const title = page.title+" | BR Digital System";
  const desc = page.intro;
  const wa = "https://wa.me/51928577224?text="+encodeURIComponent(x.greeting+page.title+".");
  const schema = {"@context":"https://schema.org","@graph":[
    {"@type":"WebPage","name":title,"url":url,"description":desc,"inLanguage":x.code,
      "publisher":{"@type":"Organization","name":"BR Digital System","url":domain+"/"}},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":x.home,"item":domain+home},
      {"@type":"ListItem","position":2,"name":page.title,"item":url}]}
  ]};
  const langs = ["es","en","de"].map(code=>`<a href="${localizedDetailPath(page.path,code)}" lang="${code}"${code===lang?' aria-current="page"':''}>${code.toUpperCase()}</a>`).join("");
  const homeSection = id => home+"#"+id;
  const photo = realScreenshot(page,x);
  return `<!doctype html>
<html lang="${x.code}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">${detailAlternates(page.path)}<meta name="robots" content="index, follow, max-image-preview:large"><meta property="og:type" content="website"><meta property="og:locale" content="${x.locale}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${domain}/images/logo-og.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/images/favicon-192.png"><link rel="stylesheet" href="/seo.css"><script type="application/ld+json">${JSON.stringify(schema).replaceAll("<","\\u003c")}</script></head><body><header><div class="wrap bar"><a class="brand" href="${home}"><img src="/images/favicon-192.png" alt="" width="38" height="38">BR Digital System</a><nav aria-label="${esc(x.nav)}"><a href="${homeSection("servicios")}">${esc(x.services)}</a><a href="${homeSection("casos")}">${esc(x.cases)}</a><a href="${homeSection("cotizar-proyecto")}">${esc(x.contact)}</a>${langs}</nav></div></header><main><div class="hero"><div class="wrap"><p class="breadcrumbs"><a href="${home}">${esc(x.home)}</a> / ${esc(page.title)}</p><p class="eyebrow">${esc(page.external?x.project:x.solutions)}</p><h1>${esc(page.heading)}</h1><p>${esc(desc)}</p><div class="actions"><a class="button primary" href="${esc(wa)}">${esc(x.quote)} ↗</a>${page.external?`<a class="button secondary" href="${esc(page.external)}" target="_blank" rel="noopener noreferrer">${esc(x.visit)} ↗</a>`:`<a class="button secondary" href="${homeSection("casos")}">${esc(x.viewCases)}</a>`}</div></div></div>${photo}<div class="wrap grid">${page.sections.map(([h,t])=>`<section class="card"><h2>${esc(h)}</h2><p>${esc(t)}</p></section>`).join("")}</div><section class="cta"><div class="wrap"><h2>${esc(x.quoteTitle)}</h2><p>${esc(x.quoteText)}</p><div class="actions"><a class="button primary" href="${esc(wa)}">${esc(x.chat)} ↗</a><a href="mailto:brdigitalsystem.contact@gmail.com">brdigitalsystem.contact@gmail.com</a></div></div></section><section class="wrap related"><h2>${esc(x.related)}</h2>${page.links.map(([h,l])=>`<a href="${localizedDetailPath(l,lang)}">${esc(h)} ↗</a>`).join("")}</section></main><footer><div class="wrap">BR Digital System · ${esc(x.footer)} · <a href="${home}">${esc(x.home)}</a></div></footer><script src="/seo-attribution.js" defer></script></body></html>`;
}

export function renderSeoDetail(page, lang = "es") {
  return renderDetail(pageFor(page, lang), lang);
}

// Keep the three original translated campaign routes available as fallback;
// the React campaign renderer may replace these during prerendering.
export const details=pages.flatMap(p=>["en","de"].map((lang,i)=>{
  const es = p[0], path = localizedDetailPath(es,lang);
  const page = seoPages.find(item=>item.path===es);
  if (page) return { path, html:renderSeoDetail(page,lang), es, lang };
  const content=p[i+3];
  const fallback={ path:es, title:content[0], heading:content[0], intro:content[1],
    sections:[[content[2],content[3]],[content[4],content[5]]],
    links:[[ui[lang].viewCases,"/#casos"],[ui[lang].quoteTitle,"/#cotizar-proyecto"]], external:p[5] };
  return { path, html:renderDetail(fallback,lang), es, lang };
}));
