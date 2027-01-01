(() => {
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const isToken = (value) => typeof value === "string" && /^[a-zA-Z0-9._~-]{1,80}$/.test(value);
  const get = (key, fallback) => { try { return JSON.parse(sessionStorage.getItem(key)) || fallback; } catch { return fallback; } };
  const set = (key, value) => { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* restricted */ } };
  const path = /^\/[a-zA-Z0-9/_-]{0,150}$/.test(location.pathname) ? location.pathname : "/";
  let entry = get("brds_entry", null);
  if (!entry || !/^\/[a-zA-Z0-9/_-]{0,150}$/.test(entry.landing) || (entry.referrer && !/^[a-zA-Z0-9.-]{1,100}$/.test(entry.referrer))) {
    let referrer;
    try { const url = new URL(document.referrer); if (/^https?:$/.test(url.protocol) && url.origin !== location.origin && /^[a-zA-Z0-9.-]{1,100}$/.test(url.hostname)) referrer = url.hostname; } catch { /* direct */ }
    entry = { landing: path, referrer }; set("brds_entry", entry);
  }
  const search = new URLSearchParams(location.search);
  const incoming = Object.fromEntries(keys.map(key => [key, search.get(key)]).filter(([,value]) => isToken(value)));
  const prior = get("brds_utm", {});
  const utm = Object.keys(incoming).length ? incoming : Object.fromEntries(keys.filter(key => isToken(prior[key])).map(key => [key, prior[key]]));
  if (Object.keys(utm).length) set("brds_utm", utm);
  const ref = [keys.map(key => utm[key]).filter(Boolean).join("/"), entry.referrer, entry.landing].filter(Boolean).join(" | ");
  for (const link of document.querySelectorAll('a[href^="https://wa.me/51928577224?"]')) {
    const url = new URL(link.href);
    const message = url.searchParams.get("text") || "";
    link.addEventListener("click",()=>window.gtag?.("event","click_whatsapp",{cta_location:"commercial_detail"}));
    if (ref) { url.searchParams.set("text", message + "\n\nRef. " + ref); link.href = url.href; }
  }
})();
