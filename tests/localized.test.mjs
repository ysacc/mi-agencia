import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";
const scripts=["seo-attribution.js","localized-quote.js"];
for(const lang of ["en","de"]){
 test(lang+": indexable page, language selector, price estimator and WhatsApp quote",()=>{
  const html=readFileSync("dist/"+lang+"/index.html","utf8");
  const errors=[];const console=new VirtualConsole();console.on("jsdomError",error=>errors.push(error.message));
  const dom=new JSDOM(html,{url:"https://brdigitalsystem.online/"+lang+"?utm_source=facebook&utm_campaign=jan",referrer:"https://facebook.com/groups/example",runScripts:"outside-only",virtualConsole:console});
  const {document}=dom.window;
  assert.equal(document.documentElement.lang,lang);
  assert.equal(document.querySelector('link[rel=canonical]').href,"https://brdigitalsystem.online/"+lang);
  for(const code of ["es-PE","en","de","x-default"]) assert.equal(document.querySelectorAll('link[hreflang="'+code+'"]').length,1);
  assert.equal(document.querySelectorAll("h1").length,1);
  for(const id of ["services","projects","plans","quote"]) assert.ok(document.getElementById(id));
  for(const script of scripts) dom.window.eval(readFileSync("dist/"+script,"utf8"));
  const quote=document.getElementById("estimate");
  quote.elements.plan.value="1";quote.elements.extras.value="2";
  quote.dispatchEvent(new dom.window.Event("input",{bubbles:true}));
  assert.equal(document.querySelector("#estimate-total").textContent,"S/ 459");
  quote.dispatchEvent(new dom.window.Event("submit",{bubbles:true,cancelable:true}));
  assert.equal(dom.window.dataLayer.at(-1).event,"quote_prepared");
  const project=document.getElementById("project-quote");
  project.elements.project.value="private test words";
  project.dispatchEvent(new dom.window.Event("submit",{bubbles:true,cancelable:true}));
  assert.ok(!JSON.stringify(dom.window.dataLayer).includes("private test words"));
  assert.match(new URL(document.querySelector('a[href^="https://wa.me/"]').href).searchParams.get("text"),/facebook\/jan/);
  assert.ok(errors.some(e=>e.includes("navigation")));
  dom.window.close();
 });
}

test("28 localized service/case/industry pages have reciprocal hreflang, links and rewrite",async()=>{
 const {details}=await import("../scripts/localized-detail.mjs");
 const routes=JSON.parse(readFileSync("vercel.json","utf8")).rewrites;
 const sitemap=readFileSync("dist/sitemap.xml","utf8");
 assert.equal(details.length,28);
 for (const entry of details) {
  const localized=readFileSync("dist"+entry.path+"/index.html","utf8");
  const parent=readFileSync("dist"+entry.es+"/index.html","utf8");
  assert.ok(parent.includes('href="https://brdigitalsystem.online'+entry.path+'"'),entry.path);
  assert.ok(localized.includes('href="https://brdigitalsystem.online'+entry.es+'"'),entry.path);
  assert.ok(sitemap.includes("<loc>https://brdigitalsystem.online"+entry.path+"</loc>"),entry.path);
  assert.ok(routes.some(r=>r.source===entry.path&&r.destination===entry.path+"/index.html"));
  assert.ok(localized.includes('href="/'+entry.lang+'#quote"'));
 }
});
