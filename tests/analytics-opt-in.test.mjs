import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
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
 window.gtag("event","quote_prepared",{cta_location:"quote",project:"private body"});
 assert.ok(!JSON.stringify(window.brGaLayer).includes("private body"));
 assert.ok(!JSON.stringify(window.brGaLayer).includes("private%40"));
 buttons[1].click();assert.equal(window["ga-disable-G-TESTONLY"],true);
 const n=window.brGaLayer.length;
 window.gtag("event","click_whatsapp",{});
 assert.equal(window.brGaLayer.length,n);
 dom.window.close();
});
