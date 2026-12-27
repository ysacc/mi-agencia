import assert from "node:assert/strict";
import { test } from "node:test";
import { spawnSync } from "node:child_process";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseVideoCatalog, validateVideo, validateMediaUrl } from "../.test-dist/data/videoCatalog.js";

const example = {
  id: "test-br",
  title: "BR Video de prueba",
  description: "Texto de prueba, no publicación",
  language: "es-PE",
  videoUrl: "https://example.com/clip.mp4",
  publishedAt: "2026-12-26T00:00:00Z",
};

test("valida tipo, longitud, idioma, identificador y recursos sin esquema inseguro", () => {
  assert.equal(validateVideo(example).id, example.id);
  for (const url of ["javascript:alert(1)", "http://example.com/clip.mp4", "//evil.com/clip.mp4", "https://a:b@example.com/clip.mp4", "https://example.com/clip.mp4?token=secret", "/videos/../clip.mp4", "/videos/clip.svg"]) {
    assert.throws(() => validateMediaUrl(url, "video"));
  }
  assert.throws(() => validateVideo({ ...example, id: "../secret" }));
  assert.throws(() => validateVideo({ ...example, language: "pt" }));
  assert.throws(() => validateVideo({ ...example, title: "" }));
  assert.throws(() => parseVideoCatalog([example, example]));
  assert.equal(parseVideoCatalog([example, { ...example, id: "test-2", publishedAt: "2026-12-27T00:00:00Z" }])[0].id, "test-2");
});

test("borrador local no toca catálogo, publicación y retirada requieren confirmación y son reversibles", async () => {
  const directory = await mkdtemp(path.join(tmpdir(), "br-videos-test-"));
  try {
    const catalog = path.join(directory, "public/videos/catalog.json");
    const script = fileURLToPath(new URL("../scripts/videos.mjs", import.meta.url));
    await mkdir(path.dirname(catalog), { recursive: true });
    await writeFile(catalog, "[]\n");
    await writeFile(path.join(directory, "draft.json"), JSON.stringify(example));
    const run = (...args) => spawnSync(process.execPath, ["--experimental-strip-types", script, ...args], { cwd: directory, encoding: "utf8" });
    assert.equal(run("draft", "draft.json").status, 0);
    assert.deepEqual(JSON.parse(await readFile(catalog, "utf8")), []);
    assert.equal(run("publish", example.id).status, 1);
    assert.equal(run("publish", example.id, "--confirm").status, 0);
    const published = JSON.parse(await readFile(catalog, "utf8"));
    assert.equal(published[0].id, example.id);
    assert.equal(run("validate").status, 0);
    assert.equal(run("unpublish", example.id).status, 1);
    assert.equal(run("unpublish", example.id, "--confirm").status, 0);
    assert.deepEqual(JSON.parse(await readFile(catalog, "utf8")), []);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
