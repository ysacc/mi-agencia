import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { details, detailAlternates, renderSeoDetail } from "./localized-detail.mjs";
import { alternates, localizedRoutes, localizedHomeHead } from "./localized-pages.mjs";
import { seoPages } from "./seo-pages.mjs";

const domain = "https://brdigitalsystem.online";
const brand = "BR Digital System";
const mainRoutes = [
  ["/","/src/App.tsx"],
  ["/web-para-negocios","/src/campaigns/pages/WebParaNegocios.tsx"],
  ["/tienda-online","/src/campaigns/pages/TiendaOnline.tsx"],
  ["/sistemas-a-medida","/src/campaigns/pages/SistemasAMedida.tsx"],
];
const getAssets=html=>(html.match(/<script\b[^>]*type="module"[^>]*><\/script>|<link\b[^>]*(?:rel="stylesheet"|rel="modulepreload")[^>]*>/g)||[]).join("");
const getLocalizedHead=html=>html.match(/<head>([\s\S]*?)<\/head>/)[1].replace(/<link rel="stylesheet"[^>]*>/g,"");
const renderDocument=(lang,head,assets,body)=>'<!doctype html><html lang="'+lang+'"><head>'+head+assets+'</head><body><div id="root">'+body+'</div></body></html>';
const unevaluatedHome=await readFile("dist/index.html","utf8");
const server = await createServer({server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true,include:[]}});
try{
  const {setLocaleForRender}=await server.ssrLoadModule("/src/lib/i18n.ts");
  setLocaleForRender("es");
  for(const [route,entry] of mainRoutes){
    setLocaleForRender("es");
    const {default:Component}=await server.ssrLoadModule(entry);
    const f=`dist${route === "/" ? "/" : route+"/"}index.html`;
    let html=await readFile(f,"utf8");
    html=html.replace("</head>",(route === "/"?alternates:detailAlternates(route))+"</head>");
    const body=renderToString(createElement(Component));
    if(!html.includes('<div id="root"></div>'))throw new Error(`Root not found: ${route}`);
    await writeFile(f,html.replace('<div id="root"></div>',()=>`<div id="root">${body}</div>`));
    if(route!=="/"){
      const assets=getAssets(html);
      if(!assets)throw new Error("No React assets for campaign "+route);
      for(const localized of details.filter(d=>d.es===route)){
        setLocaleForRender(localized.lang);
        const localBody=renderToString(createElement(Component));
        const localHead=getLocalizedHead(localized.html);
        await mkdir("dist"+localized.path,{recursive:true});
        await writeFile("dist"+localized.path+"/index.html",renderDocument(localized.lang,localHead,assets,localBody));
      }
    }
  }
  const {default:App}=await server.ssrLoadModule("/src/App.tsx");
  const assets=getAssets(unevaluatedHome);
  const {getLocalizedWebFaq}=await server.ssrLoadModule("/src/data/webFaq.ts");
  for(const lang of ["en","de"]){
    setLocaleForRender(lang);
    let head=localizedHomeHead(lang);
    const schema={"@context":"https://schema.org","@graph":[{"@type":"WebSite","name":brand,"url":domain+"/"+lang,"inLanguage":lang},{"@type":"FAQPage","mainEntity":getLocalizedWebFaq().map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))}]};
    head+= '<meta name="theme-color" content="#0a1832"><meta property="og:type" content="website"><meta property="og:site_name" content="'+brand+'"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">'+JSON.stringify(schema).replaceAll("<","\\u003c")+'</script>';
    if(!assets)throw new Error("No main React assets found for "+lang);
    const body=renderToString(createElement(App));
    await mkdir("dist/"+lang,{recursive:true});await writeFile("dist/"+lang+"/index.html",renderDocument(lang,head,assets,body));
  }
  setLocaleForRender("es");
}finally{await server.close();}

for(const p of seoPages){await mkdir(`dist${p.path}`,{recursive:true});await writeFile(`dist${p.path}/index.html`,renderSeoDetail(p));}
const mainSet=new Set(mainRoutes.map(([route])=>route));
for(const p of details.filter(d=>!mainSet.has(d.es))){await mkdir("dist"+p.path,{recursive:true});await writeFile("dist"+p.path+"/index.html",p.html);}
// Disabled by default. Only the owner's verified GA4 measurement ID enables the consent UI.
// GA4 enhanced measurement must be disabled in the web data stream before enabling.
// Fail closed even when the measurement ID was already present in a hosting environment.
const gaId=process.env.BR_GA4_PRIVACY_VERIFIED === "1" ? (process.env.BR_GA4_MEASUREMENT_ID || "") : "";
const gaQa=process.env.BR_GA4_QA === "1";
if (gaQa && gaId!=="G-TESTONLY") throw Error("QA must use dummy ID only");
if (!gaQa && gaId==="G-TESTONLY") throw Error("Dummy GA4 ID requires QA mode");
if(/^G-[A-Z0-9]{5,20}$/.test(gaId)){
  for(const route of [...mainRoutes.map(([r])=>r),...seoPages.map(p=>p.path),...localizedRoutes,...details.map(p=>p.path)]){
    const f="dist"+(route==="/"?"":route)+"/index.html";
    const html=await readFile(f,"utf8");
    await writeFile(f,html.replace("</body>",'<script src="/analytics-opt-in.js" data-ga-id="'+gaId+'"'+(gaQa?' data-ga-qa="1"':'')+' defer></script></body>'));
  }
}
const routes=[...mainRoutes.map(([route])=>route),...seoPages.map(p=>p.path),...localizedRoutes,...details.map(p=>p.path)];
await writeFile("dist/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route=>`  <url><loc>${domain+route}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`Prerender + sitemap: ${routes.length} páginas públicas.`);
