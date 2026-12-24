import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const manifest = JSON.parse(
  await readFile(new URL("template.json", root), "utf8"),
);

test("template manifest declares the admin static-generation contract", () => {
  assert.equal(manifest.category, "admin");
  assert.equal(manifest.stack, "react-vite");
  assert.equal(manifest.rendering, "static-generation");
  assert.deepEqual(manifest.requiredRuntimeCapabilities, []);
  assert.ok(manifest.id);
  assert.ok(Array.isArray(manifest.features) && manifest.features.length > 0);
  assert.ok(manifest.pages && Object.keys(manifest.pages).length > 0);
});

test("declared entry points exist in the source tree", async () => {
  for (const entry of Object.values(manifest.entryPoints)) {
    const ok = await access(new URL(entry, root))
      .then(() => true)
      .catch(() => false);
    assert.ok(ok, `Entry file is missing: ${entry}`);
  }
});

test("required documents and asset credits are present", async () => {
  const required = [
    "README.md",
    "AGENTS.md",
    "DESIGN.md",
    "TEMPLATE.md",
    "CONTENT-MAP.md",
    "ASSET-MAP.md",
    "COMPONENTS.md",
    "LICENSE",
    "ASSET-CREDITS.json",
    "index.html",
    "package.json",
    "src/styles/tokens.css",
    "src/content/config.json",
    "src/content/navigation.json",
  ];
  for (const file of required) {
    const ok = await access(new URL(file, root))
      .then(() => true)
      .catch(() => false);
    assert.ok(ok, `missing required file: ${file}`);
  }
  const credits = JSON.parse(
    await readFile(new URL("ASSET-CREDITS.json", root), "utf8"),
  );
  assert.ok(Array.isArray(credits));
});
