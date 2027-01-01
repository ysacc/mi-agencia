import assert from "node:assert/strict";
import { test } from "node:test";
import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";
import { captureUtm, getEntry, withUtm } from "../.test-dist/lib/utm.js";
import { buildWhatsAppUrl } from "../.test-dist/lib/whatsapp.js";
import { trackFormSubmit, trackPageView } from "../.test-dist/lib/analytics.js";

test("origen de Facebook, sesión y datos minimizados", () => {
  const dom = new JSDOM('<html lang="es-PE"><title>BR</title></html>', {url:"https://brdigitalsystem.online/web-para-negocios?utm_source=facebook&utm_medium=group&utm_campaign=lima&email=private%40example.com", referrer:"https://facebook.com/groups/123?name=secret"});
  globalThis.window=dom.window; globalThis.document=dom.window.document;
  assert.equal(captureUtm().utm_source,"facebook");
  assert.deepEqual(getEntry(), {landing:"/web-para-negocios", referrer:"facebook.com"});
  window.history.replaceState({}, "", "/");
  const url=buildWhatsAppUrl({message:"Cotización de ejemplo"});
  assert.match(new URL(url).searchParams.get("text"), /facebook\/group\/lima \| facebook.com \| \/web-para-negocios/);
  assert.equal(withUtm("/#cotizar-proyecto"),"/?utm_source=facebook&utm_medium=group&utm_campaign=lima#cotizar-proyecto");
  trackPageView({page:"/"});
  trackFormSubmit({page:"/",location:"cotizador"});
  assert.equal(window.dataLayer.at(-1).event,"quote_prepared");
  assert.equal(window.dataLayer.at(-1).landing_page,"/web-para-negocios");
  assert.ok(!JSON.stringify(window.dataLayer).includes("private"));
  window.history.replaceState({}, "", "/?utm_source=contact%40example.com");
  assert.ok(!buildWhatsAppUrl({message:"Consulta"}).includes("example.com"));
  dom.window.close();
});

test("página estática conserva campaña y etiqueta la consulta sin enviarla", () => {
  const html=readFileSync("dist/web-para-pastelerias/index.html","utf8");
  assert.ok(html.includes('/seo-attribution.js'));
  const dom=new JSDOM(html,{url:"https://brdigitalsystem.online/web-para-pastelerias?utm_source=facebook&utm_medium=group&utm_campaign=pastelerias",runScripts:"outside-only",referrer:"https://facebook.com/groups/123?secret=value"});
  dom.window.eval(readFileSync("dist/seo-attribution.js","utf8"));
  const text=new URL(dom.window.document.querySelector('a[href^="https://wa.me/"]').href).searchParams.get("text");
  assert.match(text,/facebook\/group\/pastelerias/);
  assert.match(text,/web-para-pastelerias/);
  assert.ok(!text.includes("secret"));
  dom.window.close();
});
