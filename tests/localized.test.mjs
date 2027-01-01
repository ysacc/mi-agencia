import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";

const locales = ["es", "en", "de"];
const homePath = locale => locale === "es" ? "/" : "/" + locale;
const homeHtml = locale => readFileSync("dist" + homePath(locale) + (locale === "es" ? "" : "/") + "index.html", "utf8");
const domain = "https://brdigitalsystem.online";
const sections = ["inicio","ofertas","casos","servicios","soluciones","sectores","planes","marketing","combos","cotizador","ejemplos","cotizar-proyecto"];
const languageCopy = {
  es: { menu: "Menú", project: "Proyectos", plan: "Web Negocio", studio: "Sistemas", quote: "Consultar presupuesto por WhatsApp", body: "Hola BR Digital System", request: /solicitud excede/, sector: /Restaurantes y cafeterías/, lead: /Cuéntanos qué necesitas/ },
  en: { menu: "Menu", project: "Projects", plan: "Business Website", studio: "Systems", quote: "Request a quote via WhatsApp", body: "Hello BR Digital System", request: /exceeds the plan/, sector: /Restaurants and cafés/, lead: /Tell us what you need/ },
  de: { menu: "Menü", project: "Projekte", plan: "Unternehmenswebsite", studio: "Systeme", quote: "Angebot über WhatsApp anfragen", body: "Hallo BR Digital System", request: /überschreitet die im Paket/, sector: /Restaurants und Cafés/, lead: /Erzählen Sie uns/ },
};

test("SSR: las tres versiones tienen el mismo contenido y estructura comercial, capturas, demos, navegación y metadatos", () => {
  let reference;
  const titles = new Set();
  for (const locale of locales) {
    const dom = new JSDOM(homeHtml(locale), { url: domain + homePath(locale) });
    const { document } = dom.window;
    assert.equal(document.documentElement.lang, locale === "es" ? "es-PE" : locale);
    assert.equal(document.querySelector('link[rel="canonical"]').href, domain + homePath(locale));
    for (const code of ["es-PE","en","de","x-default"]) assert.equal(document.querySelectorAll('link[hreflang="'+code+'"]').length,1);
    assert.equal(document.querySelectorAll("h1").length,1);
    assert.ok(!titles.has(document.title));
    titles.add(document.title);
    assert.ok(document.querySelector('script[type="module"][src*="/assets/"]'));
    assert.ok(document.querySelector(".language-switch a[aria-current='page'][lang='"+locale+"']"));
    for (const id of sections) assert.ok(document.getElementById(id), locale + "#" + id);
    const root = document.querySelector("#root");
    assert.ok(root.querySelector(".web-root"));
    assert.match(root.querySelector("#sectores").textContent, languageCopy[locale].sector);
    assert.match(root.querySelector("#cotizar-proyecto").textContent, languageCopy[locale].lead);
    assert.ok(root.querySelector("#cotizador select").textContent.includes(languageCopy[locale].plan));
    const realCaptures = [...root.querySelectorAll(".real-site-capture img")].map(image => image.getAttribute("src"));
    const metrics = {
      sectionIDs: [...root.querySelectorAll("main section")].map(node => node.id),
      cases: root.querySelectorAll(".case-card").length,
      offers: root.querySelectorAll(".growth-offer").length,
      solutions: root.querySelectorAll(".service-tile").length,
      sectors: root.querySelectorAll(".sector-link").length,
      plans: root.querySelectorAll("#planes .plan-card").length,
      modes: root.querySelectorAll(".studio-tabs button").length,
      captures: realCaptures,
      demoCount: root.querySelectorAll(".demo-live-preview iframe").length,
    };
    assert.equal(metrics.cases, 5);
    assert.equal(metrics.captures.length, 5);
    assert.equal(metrics.plans, 3);
    assert.equal(metrics.modes, 3);
    assert.equal(metrics.demoCount, 3);
    if (reference) assert.deepEqual(metrics, reference, locale);
    else reference = metrics;
    for (const path of realCaptures) assert.ok(existsSync("dist" + path), path);
    for (const frame of root.querySelectorAll(".demo-live-preview iframe")) {
      const src = frame.getAttribute("src");
      assert.ok(existsSync("dist" + src), src);
      assert.match(src, locale === "es" ? /\/demos\/[^/]+\.html$/ : new RegExp("-"+locale+"\\.html$"));
    }
    for (const a of root.querySelectorAll('a[href^="#"]')) assert.ok(document.getElementById(a.getAttribute("href").slice(1)), locale+" "+a.outerHTML);
    dom.window.close();
  }
});

for (const locale of locales) {
  test(locale + ": React real conserva menú, estudio, cotizador, formularios y atribución sin envío externo", async () => {
    const errors = [];
    const console = new VirtualConsole();
    console.on("jsdomError", error => errors.push(error.message));
    const dom = new JSDOM('<!doctype html><html lang="'+(locale === "es" ? "es-PE" : locale)+'"><head><title>BR Digital System</title></head><body><div id="root"></div></body></html>', {
      url: domain + homePath(locale) + "?utm_source=facebook&utm_campaign=jan",
      referrer: "https://facebook.com/groups/example",
      pretendToBeVisual: true,
      virtualConsole: console,
    });
    const { window } = dom;
    const { document } = window;
    globalThis.window = window;
    globalThis.document = document;
    Object.defineProperty(globalThis, "navigator", { value: window.navigator, configurable: true });
    globalThis.HTMLElement = window.HTMLElement;
    globalThis.Element = window.Element;
    globalThis.getComputedStyle = window.getComputedStyle.bind(window);
    globalThis.requestAnimationFrame = window.requestAnimationFrame.bind(window);
    globalThis.cancelAnimationFrame = window.cancelAnimationFrame.bind(window);
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    window.matchMedia = query => ({ matches: query === "(max-width:1100px)", media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent() { return true; } });
    window.HTMLElement.prototype.scrollIntoView = function () {};
    const { createElement, act } = await import("react");
    const { createRoot } = await import("react-dom/client");
    const { setLocaleForRender } = await import("../.test-dist/lib/i18n.js");
    const { default: App } = await import("../.test-dist/App.js");
    const { quoteMessage } = await import("../.test-dist/data/plans.js");
    setLocaleForRender(locale);
    const root = createRoot(document.getElementById("root"));
    const click = element => act(() => element.click());
    const select = (element, value) => act(() => {
      element.value = value;
      element.dispatchEvent(new window.Event("change", { bubbles: true }));
    });
    const input = (element, value, prototype = window.HTMLInputElement.prototype) => act(() => {
      Object.getOwnPropertyDescriptor(prototype, "value").set.call(element, value);
      element.dispatchEvent(new window.Event("input", { bubbles: true }));
    });
    try {
      await act(() => root.render(createElement(App)));
      const menu = document.querySelector(".menu-toggle");
      assert.ok(menu.textContent.includes(languageCopy[locale].menu));
      await click(menu);
      assert.equal(menu.getAttribute("aria-expanded"), "true");
      assert.equal(document.querySelector('#main-nav a[href="#casos"]').textContent.trim(), languageCopy[locale].project);
      await click(document.querySelector('#main-nav .nav-group-toggle'));
      assert.equal(document.querySelector('#main-nav .nav-group-toggle').getAttribute("aria-expanded"), "true");
      await act(() => document.getElementById("main-nav").dispatchEvent(new window.KeyboardEvent("keydown", { key:"Escape", bubbles:true })));
      assert.equal(menu.getAttribute("aria-expanded"), "false");

      const modes = [...document.querySelectorAll(".studio-tabs button")];
      assert.equal(modes.length, 3);
      assert.equal(modes[0].getAttribute("aria-pressed"), "true");
      await click(modes[2]);
      assert.equal(modes[2].getAttribute("aria-pressed"), "true");
      assert.equal(modes[0].getAttribute("aria-pressed"), "false");
      assert.ok(modes[2].textContent.includes(languageCopy[locale].studio));
      assert.match(document.querySelector(".studio-caption").textContent, /03\s*\/\s*03/);

      const planSelect = document.querySelector("#cotizador select");
      await click(document.querySelector("#planes .plan-card button"));
      assert.equal(planSelect.value, "esencial");
      assert.equal(document.activeElement, planSelect);
      await select(planSelect, "negocio");
      assert.equal(planSelect.value, "negocio");
      assert.ok(planSelect.selectedOptions[0].textContent.includes(languageCopy[locale].plan));
      await input(document.getElementById("extras"), "2");
      assert.ok(document.querySelector(".quote-total").textContent.includes("S/ 459"));
      assert.match(quoteMessage("negocio",2,"example.com","Example project"), languageCopy[locale].request);
      assert.ok(quoteMessage("negocio",2,"example.com","Example project").startsWith(languageCopy[locale].body));
      assert.ok(document.querySelector(".quote-card button").textContent.includes(languageCopy[locale].quote));
      await input(document.getElementById("extras"), "-1");
      assert.equal(document.querySelector(".quote-card button").disabled, true);
      await input(document.getElementById("extras"), "2");
      await input(document.getElementById("business"), "private quotation words");
      await act(() => document.querySelector(".quote-card").dispatchEvent(new window.Event("submit",{bubbles:true,cancelable:true})));
      const project = document.getElementById("lead-project");
      const leadForm = project.closest("form");
      assert.equal(leadForm.querySelector("button[type='submit']").disabled, true);
      await input(project, "private lead project example", window.HTMLTextAreaElement.prototype);
      assert.equal(leadForm.querySelector("button[type='submit']").disabled, false);
      await select(document.getElementById("lead-service"), "Implementación Figma / React");
      await act(() => leadForm.dispatchEvent(new window.Event("submit",{bubbles:true,cancelable:true})));
      const events = window.dataLayer;
      assert.ok(events.some(event => event.event === "quote_prepared" && event.cta_location === "cotizador"));
      assert.ok(events.some(event => event.event === "quote_prepared" && event.cta_location === "contacto_proyecto" && event.service === "Implementación Figma / React"));
      assert.ok(!events.some(event => event.event === "generate_lead"), "prepared quotes are not confirmed leads");
      assert.ok(!JSON.stringify(events).includes("private quotation words"));
      assert.ok(!JSON.stringify(events).includes("private lead project example"));
      const wa = new URL(document.querySelector('a[href^="https://wa.me/"]').href);
      assert.equal(wa.pathname,"/51928577224");
      assert.ok(wa.searchParams.get("text").includes("facebook/jan"));
      assert.ok(errors.some(error => error.includes("navigation")), "JSDOM prevented real external navigation");
    } finally {
      await act(() => root.unmount());
      dom.window.close();
    }
  });
}

test("28 localized service/case/industry pages have reciprocal hreflang, real destinations and rewrite", async () => {
  const { details } = await import("../scripts/localized-detail.mjs");
  const sitemap = readFileSync("dist/sitemap.xml","utf8");
  const routes = JSON.parse(readFileSync("vercel.json","utf8")).rewrites;
  assert.equal(details.length,28);
  for (const entry of details) {
    const parent = readFileSync("dist"+entry.es+"/index.html","utf8");
    const localized = readFileSync("dist"+entry.path+"/index.html","utf8");
    assert.ok(parent.includes('href="'+domain+entry.path+'"'), entry.path);
    assert.ok(localized.includes('href="'+domain+entry.es+'"'), entry.path);
    assert.ok(sitemap.includes("<loc>"+domain+entry.path+"</loc>"), entry.path);
    assert.ok(routes.some(r => r.source===entry.path && r.destination===entry.path+"/index.html"), entry.path);
    const dom = new JSDOM(localized,{url:domain+entry.path});
    const home = new JSDOM(homeHtml(entry.lang),{url:domain+homePath(entry.lang)});
    const { document } = dom.window;
    const links = [...document.querySelectorAll('a[href^="/'+entry.lang+'#"]')];
    for (const a of links) {
      const target = new URL(a.href).hash.slice(1);
      assert.ok(home.window.document.getElementById(target), entry.path + " => " + target);
    }
    assert.ok(links.some(a => a.getAttribute("href")==="/"+entry.lang+"#cotizar-proyecto") || document.querySelector('a[href^="https://wa.me/"]'),entry.path+" contact");
    dom.window.close();
    home.window.close();
  }
});
