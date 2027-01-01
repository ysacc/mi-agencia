import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { runInNewContext } from "node:vm";
const script=readFileSync("public/analytics-opt-in.js","utf8");
const origin="https://brdigitalsystem.online";
const qaId="G-TESTONLY";
function init({lang="es-PE",url=origin+"/",qa=true,id=qaId,referrer=""}={}){
  const dom=new JSDOM('<html lang="'+lang+'"><head><title>BR</title></head><body><script>window.dataLayer=[{event:"pre_consent"}]; window.sessionStorage.setItem("brds_entry", JSON.stringify({landing:"/private-customer",referrer:"private.example.com"})); window.sessionStorage.setItem("brds_utm",JSON.stringify({utm_source:"facebook",utm_campaign:"secret-identifier"}));</script><script data-ga-id="'+id+'" '+(qa?'data-ga-qa="1"':'')+'>'+script+'</script></body></html>',{url,...(referrer?{referrer}:{}),runScripts:"dangerously"});
  return {dom,w:dom.window,d:dom.window.document,buttons:dom.window.document.querySelectorAll("aside button")};
}
test("GA4 build requires explicit privacy verification and a valid ID",()=>{
 const source=readFileSync("scripts/prerender.mjs","utf8");
 const line=source.match(/^const gaId=.*;$/m)?.[0]; assert.ok(line);
 const enabled=env=>runInNewContext(line+"\n/^G-[A-Z0-9]{5,20}$/.test(gaId)",{process:{env}});
 const id="G-TESTONLY";
 assert.equal(enabled({BR_GA4_MEASUREMENT_ID:id}),false);
 assert.equal(enabled({BR_GA4_MEASUREMENT_ID:id,BR_GA4_PRIVACY_VERIFIED:"0"}),false);
 assert.equal(enabled({BR_GA4_MEASUREMENT_ID:"invalid",BR_GA4_PRIVACY_VERIFIED:"1"}),false);
 assert.equal(enabled({BR_GA4_MEASUREMENT_ID:id,BR_GA4_PRIVACY_VERIFIED:"1"}),true);
});
test("unconfigured build does not inject optional Google Analytics",()=>{
 for(const page of ["index.html","en/index.html","de/index.html","en/business-websites/index.html"])
  assert.ok(!readFileSync("dist/"+page,"utf8").includes("data-ga-id"));
});
for(const [lang,path] of [["es-PE","/"],["en","/en"],["de","/de"]]){
 test(lang+" synthetic opt-in, revoke and sanitize; no Google requests",()=>{
  const {dom,w,d,buttons}=init({lang,url:origin+path+"?utm_source=facebook&utm_medium=group&utm_campaign=enero&utm_content=emprendedores_lima"});
  assert.equal(buttons.length,2);
  assert.equal(d.querySelectorAll('script[src*="googletagmanager"]').length,0);
  assert.equal(w.brGaLayer,undefined);
  buttons[1].click();
  assert.equal(w.brGaLayer,undefined);
  buttons[0].click();
  assert.equal(d.querySelectorAll('script[src*="googletagmanager"]').length,0,"QA can never load Google");
  assert.ok(w.brGaLayer);
  assert.equal(w.brGaLayer.filter(e=>e[0]==="event"&&e[1]==="page_view").length,1);
  const config=w.brGaLayer.find(e=>e[0]==="config")[2];
  assert.equal(config.page_language,lang);
  assert.equal(config.page_location,origin+path);
  assert.equal(config.landing_page,path);
  assert.equal(config.utm_campaign,"enero");
  assert.equal(config.campaign_name,"enero");assert.equal(config.campaign_source,"facebook");assert.equal(config.campaign_medium,"group");assert.equal(config.campaign_content,"emprendedores_lima");assert.equal(config.cookie_expires,2592000);assert.equal(config.cookie_update,false);
  assert.equal(config.page_referrer,"");
  assert.equal(config.send_page_view,false);
  assert.equal(config.allow_google_signals,false);
  assert.equal(config.allow_ad_personalization_signals,false);
  const c=w.brGaLayer.find(e=>e[0]==="consent"&&e[1]==="update")[2];assert.equal(c.analytics_storage,"granted");assert.equal(c.ad_storage,"denied");assert.equal(c.ad_user_data,"denied");assert.equal(c.ad_personalization,"denied");
  w.gtag("event","quote_prepared",{cta_location:"cotizador",service:"Web Negocio",project:"private body",link_url:"https://wa.me/?text=PRIVATE",form_destination:"https://example.com/?email=private%40example.com",error_fields:"private error"});
  w.gtag("event","generate_lead",{});
  w.gtag("event","click_whatsapp",{service:"private service",cta_location:"private-id",campaign_id:"private-campaign"});
  const all=JSON.stringify(w.brGaLayer);
  for(const token of ["pre_consent","private-customer","secret-identifier","private.example.com","private body","PRIVATE","link_url","form_destination","private%40","private error","private service","private-id","private-campaign","generate_lead"])assert.ok(!all.includes(token),token);
  assert.ok(all.includes("quote_prepared"));assert.ok(all.includes("click_whatsapp"));assert.ok(all.includes("Web Negocio"));
  d.cookie="_ga=synthetic; Path=/";d.cookie="_ga_TEST=synthetic; Path=/";d.cookie="unrelated=retain; Path=/";
  buttons[1].click();assert.equal(w["ga-disable-G-TESTONLY"],true);assert.ok(!d.cookie.includes("_ga="));assert.ok(!d.cookie.includes("_ga_TEST="));assert.ok(d.cookie.includes("unrelated=retain"));
  const n=w.brGaLayer.length;
  w.gtag("event","click_whatsapp",{});
  assert.equal(w.brGaLayer.length,n);
  dom.window.close();
 });
}
test("unsafe query, duplicate/prototype keys, hash or referrer suppress all analytics",()=>{
 for(const opts of [
  {url:origin+"/?email=private%40example.com"},
  {url:origin+"/?utm_content=private_identifier"},
  {url:origin+"/?utm_source=facebook&utm_source=google"},
  {url:origin+"/?__proto__=foo"},
  {url:origin+"/#private-id"},
  {url:origin+"/?br_qa=1"},
  {url:origin+"/",referrer:"https://example.com/private/customer?email=secret"},
  {url:origin+"/",referrer:origin+"/private/customer"}
 ]){
  const {dom,w,d,buttons}=init(opts);
  buttons[0].click();
  assert.equal(w.brGaLayer,undefined,JSON.stringify(opts));
  assert.equal(d.querySelectorAll('script[src*="googletagmanager"]').length,0);
  dom.window.close();
 }
});
test("production tag cannot load from workers.dev, dummy cannot load in production mode",()=>{
 for(const opts of [{qa:false,id:"G-ABCDE12345",url:"https://br-digital-system.brdigitalsystem-contact.workers.dev/"},{qa:false,id:qaId,url:origin+"/"}]){
  const {dom,w,d,buttons}=init(opts);
  assert.equal(buttons.length,0);
  assert.equal(w.brGaLayer,undefined);
  assert.equal(d.querySelectorAll('script[src*="googletagmanager"]').length,0);
  dom.window.close();
 }
});
test("real production configuration inserts exactly one script after explicit consent, no synthetic traffic",()=>{
  // JSDOM does not fetch external resources unless resources:'usable' is set.
  const {dom,w,d,buttons}=init({qa:false,id:"G-ABCDE12345"});
  assert.equal(d.querySelectorAll('script[src*="googletagmanager"]').length,0);
  buttons[0].click();
  assert.equal(d.querySelectorAll('script[src*="googletagmanager"]').length,1);
  assert.equal(d.querySelector('script[src*="googletagmanager"]').getAttribute("referrerpolicy"),"no-referrer");
  buttons[1].click();assert.equal(w["ga-disable-G-ABCDE12345"],true);
  buttons[0].click();assert.equal(d.querySelectorAll('script[src*="googletagmanager"]').length,1);
  dom.window.close();
});
