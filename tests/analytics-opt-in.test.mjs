import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { runInNewContext } from "node:vm";
test("GA4 build requires explicit privacy verification and a valid ID",()=>{
 const source=readFileSync("scripts/prerender.mjs","utf8");
 const line=source.match(/^const gaId=.*;$/m)?.[0];
 assert.ok(line,"privacy gate not found in prerender");
 const enabled=env=>runInNewContext(line+"\n/^G-[A-Z0-9]{5,20}$/.test(gaId)",{process:{env}});
 const id="G-TESTONLY";
 assert.equal(enabled({BR_GA4_MEASUREMENT_ID:id}),false);
 assert.equal(enabled({BR_GA4_MEASUREMENT_ID:id,BR_GA4_PRIVACY_VERIFIED:"0"}),false);
 assert.equal(enabled({BR_GA4_MEASUREMENT_ID:"invalid",BR_GA4_PRIVACY_VERIFIED:"1"}),false);
 assert.equal(enabled({BR_GA4_MEASUREMENT_ID:id,BR_GA4_PRIVACY_VERIFIED:"1"}),true);
});
test("unconfigured build does not inject optional Google Analytics",()=>{
 for(const page of ["index.html","en/index.html","de/index.html","en/business-websites/index.html"]){
  assert.ok(!readFileSync("dist/"+page,"utf8").includes("data-ga-id"));
 }
});
test("configured tag waits for consent and never replays prior local events",()=>{
 const script=readFileSync("public/analytics-opt-in.js","utf8");
 const dom=new JSDOM('<html lang="de"><head><title>BR</title></head><body><script>window.dataLayer=[{event:"private_old_event"}];</script><script data-ga-id="G-TESTONLY">'+script+'</script></body></html>',{url:"https://brdigitalsystem.online/de?email=private%40example.com",runScripts:"dangerously"});
 const {window}=dom, {document}=window;
 assert.equal(document.querySelectorAll('script[src*="googletagmanager"]').length,0);
 const buttons=document.querySelectorAll("aside button");
 buttons[1].click();
 assert.equal(document.querySelectorAll('script[src*="googletagmanager"]').length,0);
 buttons[0].click();
 assert.equal(document.querySelectorAll('script[src*="googletagmanager"]').length,1);
 assert.ok(!JSON.stringify(window.brGaLayer).includes("private_old_event"));
 window.gtag("event","quote_prepared",{cta_location:"quote",project:"private body",link_url:"https://wa.me/1234567?text=CONFIDENTIAL_QUOTE",form_destination:"https://example.com/?email=private%40example.com"});
 assert.ok(!JSON.stringify(window.brGaLayer).includes("CONFIDENTIAL_QUOTE"));
 assert.ok(!JSON.stringify(window.brGaLayer).includes("link_url"));
 assert.ok(!JSON.stringify(window.brGaLayer).includes("form_destination"));
 assert.ok(!JSON.stringify(window.brGaLayer).includes("private body"));
 assert.ok(!JSON.stringify(window.brGaLayer).includes("private%40"));
 buttons[1].click();assert.equal(window["ga-disable-G-TESTONLY"],true);
 const n=window.brGaLayer.length;
 window.gtag("event","click_whatsapp",{});
 assert.equal(window.brGaLayer.length,n);
 dom.window.close();
});
