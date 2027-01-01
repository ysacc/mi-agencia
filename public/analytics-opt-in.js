// Consent-gated GA4. Preview builds cannot send anything to Google.
(() => {
  const currentScript=document.currentScript;
  const id=currentScript?.dataset.gaId;
  const qa=currentScript?.dataset.gaQa==="1" && id==="G-TESTONLY";
  const production="https://brdigitalsystem.online";
  if(!id || !/^G-[A-Z0-9]{5,20}$/.test(id) || (!qa && (id==="G-TESTONLY" || location.origin!==production)))return;
  const routes=new Set(["/","/web-para-negocios","/tienda-online","/sistemas-a-medida","/desarrollo-figma-react","/carta-digital-restaurantes","/web-para-servicios-y-reservas","/casos/miel-y-vainilla","/casos/academy","/casos/hogar-en-calma","/casos/rusbe-nails","/casos/nexodistrito","/web-para-pastelerias","/web-para-salones-de-belleza","/web-para-inmobiliarias","/en","/de","/en/business-websites","/de/unternehmenswebseiten","/en/online-stores","/de/online-shops","/en/custom-software","/de/individuelle-software","/en/figma-to-react","/de/figma-zu-react","/en/restaurant-qr-menu","/de/restaurant-qr-speisekarte","/en/service-booking-websites","/de/webseiten-dienstleistungen-termine","/en/projects/miel-y-vainilla","/de/projekte/miel-y-vainilla","/en/projects/academy","/de/projekte/academy","/en/projects/limpiago","/de/projekte/limpiago","/en/projects/rusbe-nails","/de/projekte/rusbe-nails","/en/projects/nexodistrito","/de/projekte/nexodistrito","/en/bakery-websites","/de/konditorei-webseiten","/en/beauty-salon-websites","/de/kosmetikstudio-webseiten","/en/real-estate-websites","/de/immobilien-webseiten"]);
  const path=location.pathname;
  if(!routes.has(path))return;
  const consentKey="brds_analytics_consent";
  const campaignTokens={
    utm_source:new Set(["google","bing","facebook","instagram","linkedin","tiktok","whatsapp","email","direct","referral","fiverr","workana"]),
    utm_medium:new Set(["organic","social","group","referral","email","cpc","post","message","profile"]),
    utm_campaign:new Set(["enero","diciembre","jan","new_year","br","br_international","br_enero","br_services","portfolio","fiverr","limpiago"]),
    utm_content:new Set(["emprendedores_lima","barcelona","colombia","latinos_valencia","paginas_web","diseno_web","portfolio","figma","landing","web","sistemas","es","en","de"])
  };
  const query=new URLSearchParams(location.search);
  // Unknown keys (including email, gclid, click IDs and QA/debug flags), raw
  // values, duplicate keys or unknown fragments suppress the tag completely.
  const safeAnchors=new Set(["","inicio","ofertas","casos","servicios","soluciones","sectores","planes","marketing","combos","cotizador","ejemplos","cotizar-proyecto","preguntas","contacto","contenido"]);
  const unsafeUrl=[...query].some(([k,v])=>!Object.hasOwn(campaignTokens,k)||!campaignTokens[k].has(v)||query.getAll(k).length!==1)||!safeAnchors.has(location.hash.slice(1));
  const referralHosts={
    "google.com":"www.google.com","www.google.com":"www.google.com","www.google.com.pe":"www.google.com","google.com.pe":"www.google.com",
    "bing.com":"www.bing.com","www.bing.com":"www.bing.com","facebook.com":"www.facebook.com","www.facebook.com":"www.facebook.com","m.facebook.com":"www.facebook.com","l.facebook.com":"www.facebook.com","lm.facebook.com":"www.facebook.com",
    "instagram.com":"www.instagram.com","www.instagram.com":"www.instagram.com","l.instagram.com":"www.instagram.com","linkedin.com":"www.linkedin.com","www.linkedin.com":"www.linkedin.com","tiktok.com":"www.tiktok.com","www.tiktok.com":"www.tiktok.com","wa.me":"wa.me","web.whatsapp.com":"wa.me","fiverr.com":"www.fiverr.com","www.fiverr.com":"www.fiverr.com"
  };
  const safeReferrer=host=>Object.hasOwn(referralHosts,host)?("https://"+referralHosts[host]+"/"):"";
  const sensitiveReferrer=(()=>{try{const u=new URL(document.referrer);return !!(u.search||u.hash || (u.origin===production ? !routes.has(u.pathname) : u.pathname!=="/"));}catch{return false;}})();
  // Only collect on a URL and referrer with no unapproved arbitrary values.
  const blocked=unsafeUrl||sensitiveReferrer;
  const key=consentKey;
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
    let referrer=entry.referrer;try{const u=new URL(document.referrer);if(!referrer&&u.origin!==production&&/^https?:$/.test(u.protocol))referrer=u.hostname;}catch{/* no referrer */}
    const safe={page_location:production+path,page_title:"BR Digital System "+path,page_language:({es:"es-PE",en:"en",de:"de"})[document.documentElement.lang.split("-")[0]]||"es-PE",landing_page:routes.has(entry.landing)?entry.landing:path,page_referrer:safeReferrer(referrer),ignore_referrer:!safeReferrer(referrer)};
    const campaignFields={utm_source:"campaign_source",utm_medium:"campaign_medium",utm_campaign:"campaign_name",utm_content:"campaign_content"};
    for(const [k,allowed] of Object.entries(campaignTokens)){const value=query.get(k)||utm[k];if(allowed.has(value)){safe[k]=value;safe[campaignFields[k]]=value;}}
    return safe;
  };
  const eventNames=new Set(["page_view","click_whatsapp","click_primary_cta","lead_start","quote_prepared","view_service","click_social","form_error","cta_final_click","whatsapp_flotante_click"]);
  const locations=new Set(["hero","cotizador","contacto_proyecto","cta_final","boton_flotante","navbar","header","footer","planes","marketing","combos","casos","ejemplos","servicios","soluciones","sector","commercial_detail","localized_plan","localized_project","campaign_hero","campaign_final","campaign_nav","campaign_footer"]);
  const services=new Set(["Página web o landing","Tienda online y catálogo","Implementación Figma / React","Sistema a medida / automatización","Mejoras y SEO","Otro proyecto","Web Emprendedor","Web Negocio","Web Profesional","desarrollo-web","tienda-online","sistemas-a-medida"]);
  const networks=new Set(["instagram","facebook","tiktok","linkedin","youtube","whatsapp"]);
  let loaded=false,tracker;
  const send=(name,params={})=>{
    if(blocked||consent!=="yes"||!tracker||!eventNames.has(name))return;
    const safe=scope();
    if(locations.has(params.cta_location))safe.cta_location=params.cta_location;
    if(services.has(params.service))safe.service=params.service;
    if(networks.has(params.network))safe.network=params.network;
    if(routes.has(params.campaign_id))safe.campaign_id=params.campaign_id;
    // No arbitrary fields, text, URL, label, error detail or user identifiers.
    tracker("event",name,safe);
  };
  function clearCookies(){
    try{
      for(const item of document.cookie.split(";")){
        const name=item.split("=")[0].trim();
        if(!/^_ga(?:_[A-Za-z0-9]+)?$/.test(name))continue;
        const expired=name+"=; Max-Age=0; Path=/; SameSite=Lax";
        document.cookie=expired;
        document.cookie=expired+"; Domain="+location.hostname;
      }
    }catch{/* restricted storage */}
  }
  function enable(){
    if(consent!=="yes"||blocked)return;
    window["ga-disable-"+id]=false;
    if(loaded){tracker("consent","update",{...denied,analytics_storage:"granted"});return;}
    const queue=window.brGaLayer=[];
    tracker=function(){queue.push(arguments);};
    tracker("consent","default",denied);
    tracker("consent","update",{...denied,analytics_storage:"granted"});
    tracker("js",new Date());
    tracker("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,allow_ad_personalization:false,allow_enhanced_conversions:false,linker:{accept_incoming:false,domains:[]},cookie_expires:2592000,cookie_update:false,cookie_flags:"SameSite=Lax;Secure",...scope()});
    if(!qa){
      const script=document.createElement("script");script.async=true;script.setAttribute("referrerpolicy","no-referrer");
      script.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(id)+"&l=brGaLayer";document.head.append(script);
    }
    loaded=true;
    window.gtag=(command,name,params)=>{if(command==="event"&&name!=="page_view")send(name,params);};
    send("page_view");
  }
  function choose(value,persist=true){
    consent=value;delete ui.dataset.pending;if(persist)try{localStorage.setItem(key,value);}catch{/* consent only this page */}
    accept.setAttribute("aria-pressed",String(value==="yes"));decline.setAttribute("aria-pressed",String(value==="no"));
    if(value==="yes"){enable();if(blocked){window["ga-disable-"+id]=true;clearCookies();}}
    else{window["ga-disable-"+id]=true;tracker?.("consent","update",denied);clearCookies();}
  }
  // Set disable flag before loading any tag and fail closed on unknown URL.
  window["ga-disable-"+id]=true;
  accept.addEventListener("click",()=>choose("yes"));decline.addEventListener("click",()=>choose("no"));
  window.addEventListener("storage",e=>{if(e.key===key)choose(e.newValue==="yes"?"yes":"no",false);});
  if(consent==="yes"||consent==="no")choose(consent);
})();
