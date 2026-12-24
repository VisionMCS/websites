import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { resolve, relative } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import registry from "../src/pages/registry.json" with { type: "json" };
import { expandPages } from "../src/pages/definitions.js";
import { routePath } from "../src/content/routes.js";

const config = JSON.parse(
  await readFile(new URL("../src/content/config.json", import.meta.url), "utf8"),
);
const root = resolve("dist");

async function collect(directory) {
  const files = [];
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, item.name);
    if (item.isDirectory()) files.push(...(await collect(path)));
    else if (item.name.endsWith(".html")) files.push(path);
  }
  return files;
}
const pages = new Map();
for (const path of await collect(root)) {
  const html = await readFile(path, "utf8");
  pages.set(path, {
    html,
    ids: [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]),
  });
}

test("generated pages exist and have a single h1 with unique ids", () => {
  assert.ok(pages.size > 0, "no static pages found");
  for (const [path, { html, ids }] of pages) {
    const name = relative(root, path);
    assert.equal(new Set(ids).size, ids.length, `duplicate id: ${name}`);
    assert.equal(
      [...html.matchAll(/<h1\b/g)].length,
      1,
      `expected exactly one h1: ${name}`,
    );
  }
});

test("every internal link resolves to a built page or anchor", async () => {
  for (const [path, { html }] of pages) {
    const name = relative(root, path);
    for (const match of html.matchAll(
      /<(?:a|img|script|link)\b[^>]*\b(?:href|src)="([^"]+)"/g,
    )) {
      const href = match[1].replaceAll("&amp;", "&");
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      const url = new URL(href, pathToFileURL(path));
      if (url.protocol !== "file:") continue;
      let target = fileURLToPath(url);
      assert.ok(
        target === root || target.startsWith(root + "/"),
        `${name}: escapes site root: ${href}`,
      );
      const info = await stat(target).catch(() => null);
      assert.ok(info, `${name}: missing target: ${href}`);
      if (info.isDirectory()) target = resolve(target, "index.html");
      if (url.hash)
        assert.ok(
          pages.get(target)?.ids.includes(decodeURIComponent(url.hash.slice(1))),
          `${name}: missing anchor: ${href}`,
        );
      if (target.endsWith(".html"))
        assert.ok(pages.has(target), `${name}: missing page: ${href}`);
    }
  }
});

test("each locale renders the same page set for the same route", () => {
  const seen = new Set();
  for (const [path, { html, ids }] of pages) {
    const kind = html.match(/data-page="([^"]+)"/)?.[1];
    const project = html.match(/data-project="([^"]*)"/)?.[1] ?? "";
    const language = html.match(/<html[^>]*lang="([^"]+)"/)?.[1];
    assert.ok(kind, `missing data-page in ${relative(root, path)}`);
    assert.ok(
      config.locales.some((entry) => entry.code === language),
      `unexpected lang ${language}`,
    );
    assert.equal(
      path,
      resolve(root, routePath(config, language, kind, project), "index.html"),
    );
    for (const entry of config.locales) {
      const counterpart = resolve(
        root,
        routePath(config, entry.code, kind, project),
        "index.html",
      );
      assert.deepEqual(
        pages.get(counterpart)?.ids,
        ids,
        `id set mismatch: ${relative(root, path)} vs ${relative(root, counterpart)}`,
      );
    }
    seen.add(`${kind}:${project}`);
  }
  assert.ok(seen.has("dashboard:"));
});

test("registry-driven routes cover every collection record", async () => {
  assert.ok(registry.some((entry) => entry.id === "dashboard"));
  assert.ok(registry.some((entry) => entry.id === "contact"));
  const defaultDict = JSON.parse(
    await readFile(
      new URL(
        `../src/content/locales/${config.defaultLocale}.json`,
        import.meta.url,
      ),
      "utf8",
    ),
  );
  const listIds = new Set();
  for (const [, { html }] of pages) {
    const kind = html.match(/data-page="([^"]+)"/)?.[1];
    const project = html.match(/data-project="([^"]*)"/)?.[1] ?? "";
    if (kind) listIds.add(`${kind}:${project}`);
  }
  const expected = expandPages(defaultDict, registry);
  for (const route of expected)
    assert.ok(
      listIds.has(`${route.page}:${route.id}`),
      `missing built page ${route.page}:${route.id}`,
    );
});

test("built CSS ships the authored table heights", async () => {
  const assets = resolve(root, "assets");
  const files = (await readdir(assets)).filter((name) => name.endsWith(".css"));
  assert.ok(files.length > 0, "no stylesheet emitted");
  const css = (
    await Promise.all(files.map((name) => readFile(resolve(assets, name), "utf8")))
  ).join("\n");
  for (const name of ["table-header-height", "table-row-min-height"])
    assert.ok(css.includes(`--${name}:`), `--${name} is missing from the built CSS`);
  // Tailwind must have generated the utilities that reference them.
  assert.match(
    css,
    /height:var\(--table-header-height\)/,
    "no rule references --table-header-height: the header height never reached the bundle",
  );
});
