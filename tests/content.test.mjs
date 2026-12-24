import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import registry from "../src/pages/registry.json" with { type: "json" };
import navigation from "../src/content/navigation.json" with { type: "json" };
import brand from "../src/content/brand.json" with { type: "json" };

const root = new URL("../", import.meta.url);
const read = async (name) =>
  JSON.parse(await readFile(new URL(name, root), "utf8"));
const config = await read("src/content/config.json");
const dicts = new Map();
for (const entry of config.locales)
  dicts.set(entry.code, await read(`src/content/locales/${entry.code}.json`));
const baseline = dicts.get(config.defaultLocale);

function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.keys(value).sort().map((key) => [key, shape(value[key])]),
    );
  return value === null ? "null" : typeof value;
}
const getPath = (object, path) =>
  path.split(".").reduce((value, key) => value?.[key], object);

test("every language matches the baseline structure and enum key sets", () => {
  assert.ok(config.locales.some((item) => item.code === config.defaultLocale));
  for (const { code } of config.locales) {
    const dict = dicts.get(code);
    assert.ok(dict, `missing dictionary: ${code}`);
    assert.deepEqual(shape(dict), shape(baseline), `shape differs in ${code}`);
    assert.equal(new Set(Object.keys(dict.stageLabels)).size, 6);
    assert.equal(new Set(Object.keys(dict.leadStatusLabels)).size, 4);
    assert.equal(new Set(Object.keys(dict.sourceLabels)).size, 5);
    assert.ok(dict.meta.title && dict.meta.description);
  }
});

test("navigation labelKeys resolve in every language", () => {
  const navIds = new Set(registry.map((entry) => entry.id));
  for (const { code } of config.locales) {
    const dict = dicts.get(code);
    for (const section of navigation.sections) {
      assert.ok(
        getPath(dict, section.labelKey),
        `${code}: missing nav section ${section.labelKey}`,
      );
      for (const item of section.items) {
        assert.ok(
          getPath(dict, item.labelKey),
          `${code}: missing nav label ${item.labelKey}`,
        );
        assert.ok(navIds.has(item.page), `unknown page: ${item.page}`);
      }
    }
  }
});

test("page title/description labelKeys resolve in every language", () => {
  for (const { code } of config.locales) {
    const dict = dicts.get(code);
    for (const entry of registry) {
      if (entry.collection) continue;
      assert.ok(
        getPath(dict, entry.title),
        `${code}: ${entry.id} title key unresolved`,
      );
      if (entry.description)
        assert.ok(
          getPath(dict, entry.description),
          `${code}: ${entry.id} description key unresolved`,
        );
    }
  }
});

test("brand logo asset exists locally and carries provenance", async () => {
  const credits = await read("ASSET-CREDITS.json");
  const logo = brand.logo.src.replace(/^\.?\//, "");
  await access(resolve(root.pathname, "public", logo));
  assert.ok(
    credits.some((credit) => credit.file === `public/${logo}`),
    `logo missing from ASSET-CREDITS: ${logo}`,
  );
});

test("layout SDK is bundled and rewritten per page", async () => {
  await access(new URL("public/website-sdk.js", root));
  const shell = await readFile(new URL("index.html", root), "utf8");
  assert.match(shell, /<script[^>]+src="\.\/website-sdk\.js"><\/script>/);
  const html = await readFile(new URL("scripts/html.mjs", root), "utf8");
  assert.ok(html.includes("website-sdk.js"));
});
