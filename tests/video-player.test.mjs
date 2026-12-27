import assert from "node:assert/strict";
import { test, after } from "node:test";
import { JSDOM } from "jsdom";
const dom = new JSDOM('<!doctype html><html lang="es"><body><div id="root"></div></body></html>', { url: "https://brdigitalsystem.online/", pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
Object.defineProperty(globalThis, "navigator", { value: dom.window.navigator, configurable: true });
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const { createElement, act } = await import("react");
const { createRoot } = await import("react-dom/client");
const { default: CommercialVideos } = await import("../.test-dist/components/CommercialVideos.js");
const root = createRoot(document.getElementById("root"));
const fixture = {id:"video-test",title:"Video prueba",description:"Solo datos de prueba",language:"es-PE",videoUrl:"/videos/prueba.mp4",posterUrl:"/images/prueba.webp",captionsUrl:"/videos/prueba.vtt",publishedAt:"2026-12-26T00:00:00Z"};

test("no hay sección pública sin videos publicados", async () => {
  globalThis.fetch = async () => ({ ok: true, json: async () => [] });
  await act(() => root.render(createElement(CommercialVideos, { key: "empty" })));
  assert.equal(document.querySelector("#videos"), null);
});
test("solo carga player al pulsar; admite poster y VTT y muestra fallback ante error", async () => {
  globalThis.fetch = async () => ({ ok: true, json: async () => [fixture] });
  await act(() => root.render(createElement(CommercialVideos, { key: "available" })));
  assert.ok(document.querySelector("#videos"));
  assert.equal(document.querySelector("video"), null);
  assert.equal(document.querySelector("img").getAttribute("loading"), "lazy");
  const trigger = document.querySelector("#videos button");
  assert.equal(trigger.getAttribute("aria-label"), "Reproducir: Video prueba");
  await act(() => trigger.click());
  const player = document.querySelector("video");
  assert.equal(player.getAttribute("preload"), "none");
  assert.equal(player.querySelector("source").getAttribute("src"), fixture.videoUrl);
  assert.equal(player.querySelector("track").getAttribute("src"), fixture.captionsUrl);
  await act(() => player.dispatchEvent(new window.Event("error")));
  assert.match(document.querySelector('[role="status"]').textContent, /No se pudo reproducir/);
  assert.equal(document.querySelector('[role="status"] a').getAttribute("href"), fixture.videoUrl);
});
after(async () => { await act(() => root.unmount()); dom.window.close(); });
