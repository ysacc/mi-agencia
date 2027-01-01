// Optional. This script is injected only after an approved, valid GA4 ID
// is supplied at build time. No Google request occurs before opt-in.
(() => {
  const id=document.currentScript?.dataset.gaId;
  if(!id || !/^G-[A-Z0-9]{5,20}$/.test(id))return;
  const key="brds_analytics_consent";
  const safeToken=v=>typeof v==="string"&&/^[a-zA-Z0-9._~-]{1,80}$/.test(v)&&!/\d{7,}/.test(v);
  const copy={
    es:["Con tu permiso, Google Analytics utiliza cookies y datos técnicos de navegación para medir visitas y consultas preparadas. No enviamos el texto de tus consultas. Puedes rechazar o cambiar tu decisión en cualquier momento.","Aceptar analítica","Rechazar analítica","Preferencias de analítica","Más información"],
    en:["With your permission, Google Analytics uses cookies and technical browsing data to measure visits and prepared enquiries. We don’t send the content of your enquiries. You can decline or change your choice at any time.","Accept analytics","Decline analytics","Analytics preferences","More information"],
    de:["Mit Ihrer Einwilligung nutzt Google Analytics Cookies und technische Browserdaten, um Besuche und vorbereitete Anfragen zu messen. Die Inhalte Ihrer Anfragen werden nicht an Google Analytics gesendet. Sie können ablehnen oder Ihre Entscheidung jederzeit ändern.","Analyse akzeptieren","Analyse ablehnen","Analyseeinstellungen","Weitere Informationen"]
  }[document.documentElement.lang.split("-")[0]] || ["Optional analytics.","Accept","Decline","Analytics preferences"];
  let consent;
  try {consent=localStorage.getItem(key);}catch{/* private mode */}
  const ui=document.createElement("aside");
  ui.setAttribute("aria-label",copy[3]);
  ui.className="br-analytics-consent";
  const style=document.createElement("style");style.textContent=".br-analytics-consent{padding:12px 16px;position:relative;background:#eef3ff;color:#132340;display:flex;gap:10px;align-items:center;flex-wrap:wrap;font:14px/1.4 system-ui,sans-serif}.br-analytics-consent>span{flex:1;min-width:min(100%,260px)}.br-analytics-consent[data-pending]{position:fixed;bottom:16px;left:16px;right:16px;z-index:9999;border:1px solid #b7cadb;border-radius:12px;box-shadow:0 8px 32px #07142c33;max-width:980px;margin:auto}@media(max-width:720px){.br-analytics-consent[data-pending]{bottom:90px;left:12px;right:12px;font-size:12px;gap:8px}.br-analytics-consent:not([data-pending]){margin-bottom:96px}.br-analytics-consent>span{min-width:100%}.br-analytics-consent button{flex:1}}";
  document.head.append(style);
  if(consent!=="yes"&&consent!=="no")ui.dataset.pending="";
  const message=document.createElement("span");message.textContent=copy[0];
  const privacy=document.createElement("a");privacy.href="/privacy.html#"+(document.documentElement.lang.split("-")[0]);privacy.textContent=copy[4]||"Privacy";privacy.style.cssText="color:#183bb4;text-decoration:underline";
  const button=(label)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="border:1px solid #244fe1;background:white;color:#132340;padding:8px 12px;border-radius:6px;cursor:pointer";return b;};
  const accept=button(copy[1]), decline=button(copy[2]);ui.append(message,privacy,accept,decline);document.body.append(ui);
  const denied={analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
  const scope=()=>{
    let entry={},utm={};try{entry=JSON.parse(sessionStorage.getItem("brds_entry")||"{}")||{};utm=JSON.parse(sessionStorage.getItem("brds_utm")||"{}")||{};}catch{/* private mode */}
    let referrer=entry.referrer;try{const u=new URL(document.referrer);if(!referrer&&u.origin!==location.origin&&/^https?:$/.test(u.protocol))referrer=u.hostname;}catch{/* no referrer */}
    const safe={page_location:location.origin+location.pathname,page_title:document.title,page_language:document.documentElement.lang,landing_page:/^\/[a-zA-Z0-9/_-]{0,150}$/.test(entry.landing)?entry.landing:location.pathname,page_referrer:/^[a-zA-Z0-9.-]{1,100}$/.test(referrer)?("https://"+referrer):""};
    const query=new URLSearchParams(location.search);
    for(const k of ["utm_source","utm_medium","utm_campaign","utm_content"]){const value=query.get(k)||utm[k];if(safeToken(value))safe[k]=value;}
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
    consent=value;delete ui.dataset.pending;try{localStorage.setItem(key,value);}catch{/* consent only this page */}
    accept.setAttribute("aria-pressed",String(value==="yes"));decline.setAttribute("aria-pressed",String(value==="no"));
    if(value==="yes")enable();
    else{window["ga-disable-"+id]=true;tracker?.("consent","update",denied);}
  }
  accept.addEventListener("click",()=>choose("yes"));decline.addEventListener("click",()=>choose("no"));
  if(consent==="yes"||consent==="no")choose(consent);
})();
