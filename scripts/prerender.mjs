import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { details, detailAlternates } from "./localized-detail.mjs";
import { alternates, localizedRoutes, localizedHome } from "./localized-pages.mjs";
import { seoPages } from "./seo-pages.mjs";

const domain = "https://brdigitalsystem.online";
const brand = "BR Digital System";
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll("<","&lt;").replaceAll(">", "&gt;").replaceAll('"',"&quot;");
const mainRoutes = [
  ["/","/src/App.tsx"],
  ["/web-para-negocios","/src/campaigns/pages/WebParaNegocios.tsx"],
  ["/tienda-online","/src/campaigns/pages/TiendaOnline.tsx"],
  ["/sistemas-a-medida","/src/campaigns/pages/SistemasAMedida.tsx"],
];
const server = await createServer({server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true,include:[]}});
try{
  for(const [route,entry] of mainRoutes){
    const {default:Component}=await server.ssrLoadModule(entry);
    const f=`dist${route === "/" ? "/" : route+"/"}index.html`;
    let html=await readFile(f,"utf8");
    html=html.replace("</head>",(route === "/"?alternates:detailAlternates(route))+"</head>");
    const body=renderToString(createElement(Component));
    if(!html.includes('<div id="root"></div>'))throw new Error(`Root not found: ${route}`);
    await writeFile(f,html.replace('<div id="root"></div>',()=>`<div id="root">${body}</div>`));
  }
}finally{await server.close();}

for(const p of seoPages){
  const url=domain+p.path,title=`${p.title} | ${brand}`,desc=p.intro;
  const wa="https://wa.me/51928577224?text="+encodeURIComponent("Hola BR Digital System, quisiera una cotización. Llegué desde: "+p.title+".");
  const schema={"@context":"https://schema.org","@graph":[{"@type":"WebPage","name":title,"url":url,"description":desc,"inLanguage":"es-PE","publisher":{"@type":"Organization","name":brand,"url":domain+"/"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":domain+"/"},{"@type":"ListItem","position":2,"name":p.title,"item":url}]}]};
  const html=`<!doctype html>
<html lang="es-PE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(title)}</title><meta name="description" content="${escape(desc)}"><link rel="canonical" href="${url}">${detailAlternates(p.path)}<meta name="robots" content="index, follow, max-image-preview:large"><meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${domain}/images/logo-og.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/images/favicon-192.png"><link rel="stylesheet" href="/seo.css"><script type="application/ld+json">${JSON.stringify(schema).replaceAll("<","\\u003c")}</script></head><body><header><div class="wrap bar"><a class="brand" href="/"><img src="/images/favicon-192.png" alt="" width="38" height="38">BR Digital System</a><nav aria-label="Navegación"><a href="/#servicios">Servicios</a><a href="/#casos">Casos</a><a href="/#cotizar-proyecto">Contacto</a>${details.filter(d=>d.es===p.path).map(d=>`<a href="${d.path}" lang="${d.lang}">${d.lang.toUpperCase()}</a>`).join("")}</nav></div></header><main><div class="hero"><div class="wrap"><p class="breadcrumbs"><a href="/">Inicio</a> / ${escape(p.title)}</p><p class="eyebrow">${p.external?"PROYECTO PUBLICADO":"SOLUCIONES BR · PERÚ"}</p><h1>${escape(p.heading)}</h1><p>${escape(desc)}</p><div class="actions"><a class="button primary" href="${escape(wa)}">Solicitar cotización por WhatsApp ↗</a>${p.external?`<a class="button secondary" href="${p.external}" target="_blank" rel="noopener noreferrer">Ver proyecto publicado ↗</a>`:`<a class="button secondary" href="/#casos">Ver proyectos reales</a>`}</div></div></div><div class="wrap grid">${p.sections.map(([h,t])=>`<section class="card"><h2>${escape(h)}</h2><p>${escape(t)}</p></section>`).join("")}</div><section class="cta"><div class="wrap"><h2>¿Quieres cotizar tu proyecto?</h2><p>Comparte tu necesidad y plazo. Confirmamos alcance, disponibilidad y presupuesto antes de iniciar.</p><div class="actions"><a class="button primary" href="${escape(wa)}">Conversar por WhatsApp ↗</a><a href="mailto:brdigitalsystem.contact@gmail.com">brdigitalsystem.contact@gmail.com</a></div></div></section><section class="wrap related"><h2>También te puede interesar</h2>${p.links.map(([h,l])=>`<a href="${l}">${escape(h)} ↗</a>`).join("")}</section></main><footer><div class="wrap">BR Digital System · Desarrollo web en Perú · <a href="/">Inicio</a></div></footer><script src="/seo-attribution.js" defer></script></body></html>`;
  await mkdir(`dist${p.path}`,{recursive:true});await writeFile(`dist${p.path}/index.html`,html);
}
for(const lang of ["en","de"]){await mkdir("dist/"+lang,{recursive:true});await writeFile("dist/"+lang+"/index.html",localizedHome(lang));}
for(const p of details){await mkdir("dist"+p.path,{recursive:true});await writeFile("dist"+p.path+"/index.html",p.html);}
// Disabled by default. Only the owner's verified GA4 measurement ID enables the consent UI.
const gaId=process.env.BR_GA4_MEASUREMENT_ID || "";
if(/^G-[A-Z0-9]{5,20}$/.test(gaId)){
  for(const route of [...mainRoutes.map(([r])=>r),...seoPages.map(p=>p.path),...localizedRoutes,...details.map(p=>p.path)]){
    const f="dist"+(route==="/"?"":route)+"/index.html";
    const html=await readFile(f,"utf8");
    await writeFile(f,html.replace("</body>",'<script src="/analytics-opt-in.js" data-ga-id="'+gaId+'" defer></script></body>'));
  }
}
const routes=[...mainRoutes.map(([route])=>route),...seoPages.map(p=>p.path),...localizedRoutes,...details.map(p=>p.path)];
await writeFile("dist/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route=>`  <url><loc>${domain+route}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`Prerender + sitemap: ${routes.length} páginas públicas.`);
