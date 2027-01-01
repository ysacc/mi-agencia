// Optional. This script is injected only after an approved, valid GA4 ID
// is supplied at build time. No Google request occurs before opt-in.
(() => {
  const id=document.currentScript?.dataset.gaId;
  if(!id || !/^G-[A-Z0-9]{5,20}$/.test(id))return;
  const key="brds_analytics_consent";
  const copy={
    es:["Analítica opcional de visitas (Google Analytics).","Aceptar","Rechazar","Preferencias de analítica"],
    en:["Optional visitor analytics (Google Analytics).","Accept","Decline","Analytics preferences"],
    de:["Optionale Besuchsanalyse (Google Analytics).","Akzeptieren","Ablehnen","Analyseeinstellungen"]
  }[document.documentElement.lang.split("-")[0]] || ["Optional analytics.","Accept","Decline","Analytics preferences"];
  let consent;
  try {consent=localStorage.getItem(key);}catch{/* private mode */}
  const ui=document.createElement("aside");
  ui.setAttribute("aria-label",copy[3]);
  ui.style.cssText="padding:12px;position:relative;z-index:10;background:#eef3ff;color:#132340;display:flex;gap:12px;align-items:center;flex-wrap:wrap;font:14px system-ui,sans-serif";
  const message=document.createElement("span");message.textContent=copy[0];
  const button=(label)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="border:1px solid #244fe1;background:white;color:#132340;padding:8px 12px;border-radius:6px;cursor:pointer";return b;};
  const accept=button(copy[1]), decline=button(copy[2]);ui.append(message,accept,decline);document.body.append(ui);
  const denied={analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
  const scope=()=>{
    let entry={},utm={};try{entry=JSON.parse(sessionStorage.getItem("brds_entry")||"{}")||{};utm=JSON.parse(sessionStorage.getItem("brds_utm")||"{}")||{};}catch{/* private mode */}
    const safe={page_location:location.origin+location.pathname,page_title:document.title,page_language:document.documentElement.lang,landing_page:/^\/[a-zA-Z0-9/_-]{0,150}$/.test(entry.landing)?entry.landing:location.pathname,page_referrer:/^[a-zA-Z0-9.-]{1,100}$/.test(entry.referrer)?("https://"+entry.referrer):""};
    for(const k of ["utm_source","utm_medium","utm_campaign","utm_content"])if(typeof utm[k]==="string"&&/^[a-zA-Z0-9._~-]{1,80}$/.test(utm[k]))safe[k]=utm[k];
    return safe;
  };
  let loaded=false;
  let tracker;
  const send=(name, params={})=>{
    if(consent!=="yes"||!tracker||!["page_view","click_whatsapp","click_primary_cta","lead_start","quote_prepared","view_service","click_social","form_error","cta_final_click","whatsapp_flotante_click"].includes(name))return;
    const safe=scope();
    for(const k of ["service","cta_location","campaign_id","network","error_fields"]){
      if(typeof params[k]==="string"&&params[k].length<=80&&!/@|https?:|\d{7,}/.test(params[k]))safe[k]=params[k];
    }
    tracker("event",name,safe);
  };
  function enable(){
    if(consent!=="yes")return;
    window["ga-disable-"+id]=false;
    if(loaded){tracker("consent","update",{...denied,analytics_storage:"granted"});return;}
    // Separate queue: never replay the site's in-memory pre-consent events.
    const queue=window.brGaLayer=[];
    tracker=function(){queue.push(arguments);};
    tracker("consent","default",denied);
    tracker("consent","update",{...denied,analytics_storage:"granted"});
    tracker("js",new Date());
    tracker("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,...scope()});
    const script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(id)+"&l=brGaLayer";document.head.append(script);loaded=true;
    window.gtag=(command,name,params)=>{if(command==="event"&&name!=="page_view")send(name,params);};
    send("page_view");
  }
  function choose(value){
    consent=value;try{localStorage.setItem(key,value);}catch{/* consent only this page */}
    accept.setAttribute("aria-pressed",String(value==="yes"));decline.setAttribute("aria-pressed",String(value==="no"));
    if(value==="yes")enable();
    else{window["ga-disable-"+id]=true;tracker?.("consent","update",denied);}
  }
  accept.addEventListener("click",()=>choose("yes"));decline.addEventListener("click",()=>choose("no"));
  if(consent==="yes"||consent==="no")choose(consent);
})();
