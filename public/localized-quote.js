(() => {
  const cfg = JSON.parse(document.querySelector("#localized-messages").textContent);
  const plan = document.querySelector("#estimate"), project = document.querySelector("#project-quote");
  const direct = document.querySelector('a[href^="https://wa.me/51928577224?"]');
  const baseRef = new URL(direct.href).searchParams.get("text").split("\n\nRef. ")[1];
  function send(text, location) {
    (window.dataLayer ||= []).push({event:"quote_prepared",cta_location:location,page_language:document.documentElement.lang,page:window.location.pathname});
    window.gtag?.("event","quote_prepared",{cta_location:location});
    const url = new URL("https://wa.me/51928577224");
    url.searchParams.set("text", text + (baseRef ? "\n\nRef. " + baseRef : ""));
    window.location.assign(url.href);
  }
  function estimate() {
    const index=Number(plan.elements.plan.value), extra=Number(plan.elements.extras.value);
    const total=cfg.prices[index]+extra*80;
    return Number.isSafeInteger(extra)&&extra>=0&&Number.isSafeInteger(total)&&plan.elements.extras.value!==""?{index,extra,total}:null;
  }
  plan.addEventListener("input",()=>{ const v=estimate();document.querySelector("#estimate-total").textContent=v?"S/ "+v.total:"—"; });
  plan.addEventListener("submit",e=>{e.preventDefault();const v=estimate();if(!v)return;send([cfg.planMessage,cfg.planFields[0]+": "+cfg.planNames[v.index],cfg.planFields[1]+": "+v.extra,cfg.planFields[2]+": S/ "+v.total,cfg.planFields[3]].join("\n"),"localized_plan");});
  project.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(project);if(!String(f.get("project")).trim())return;send([cfg.message,...["service","project","deadline"].map((k,i)=>cfg.fields[i]+": "+String(f.get(k)).trim())].join("\n"),"localized_project");});
})();
