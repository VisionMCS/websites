import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { readdirSync, readFileSync } from "node:fs";

/**
 * Locks the scrim contract: the overlay behind dialogs and the mobile drawer must
 * always darken, in every theme. It must never reuse --color-ink, which inverts to
 * a near-white value in the dark theme and turns the scrim into a light wash.
 * 锁定遮罩约束:弹窗与移动端抽屉的遮罩在任何主题下都必须压暗,不得复用会随主题
 * 翻成近白色的 --color-ink。
 */

const tokens = await readFile(
  new URL("../src/styles/tokens.css", import.meta.url),
  "utf8",
);
const globals = await readFile(
  new URL("../src/styles/globals.css", import.meta.url),
  "utf8",
);

function block(source, selector) {
  const start = source.indexOf(selector);
  assert.notEqual(start, -1, `missing block: ${selector}`);
  const open = source.indexOf("{", start);
  const close = source.indexOf("}", open);
  return source.slice(open + 1, close);
}

/** Relative luminance of an rgb()/rgba() triple. rgb() 三通道的相对亮度。 */
function luminance(value) {
  const parts = value.match(/rgba?\(([^)]+)\)/);
  assert.ok(parts, `expected an rgb()/rgba() overlay value, got: ${value}`);
  const [r, g, b] = parts[1].split(",").map((part) => Number.parseFloat(part));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function overlayValue(blockText) {
  const match = blockText.match(/--color-overlay:\s*([^;]+);/);
  assert.ok(match, "--color-overlay must be declared in this theme block");
  return match[1].trim();
}

test("--color-overlay is authored in tokens.css for both themes", () => {
  for (const selector of [":root", '[data-theme="dark"]']) {
    const value = overlayValue(block(tokens, selector));
    assert.ok(
      luminance(value) < 40,
      `overlay in ${selector} must stay dark (luminance < 40), got ${value}`,
    );
  }
});

test("Tailwind consumes the overlay token instead of defining it", () => {
  assert.match(
    globals,
    /--color-overlay:\s*var\(--color-overlay\);/,
    "globals.css must map --color-overlay to the hand-authored token",
  );
});

test("no scrim reuses an inverting colour", async () => {
  const offenders = [];
  let scrims = 0;
  for (const dir of ["ui", "admin", "crm"]) {
    const base = new URL(`../src/components/${dir}/`, import.meta.url);
    for (const file of readdirSync(base)) {
      if (!file.endsWith(".tsx")) continue;
      const source = await readFile(new URL(file, base), "utf8");
      for (const line of source.split("\n")) {
        // A scrim is a full-bleed fixed layer behind a floating surface.
        if (!/fixed inset-0/.test(line)) continue;
        scrims += 1;
        if (/bg-ink\/|bg-white\/|bg-black\//.test(line))
          offenders.push(`${dir}/${file}: inverting colour → ${line.trim()}`);
        if (!/bg-overlay/.test(line))
          offenders.push(`${dir}/${file}: scrim without bg-overlay → ${line.trim()}`);
      }
    }
  }
  assert.ok(scrims >= 2, `expected the dialog and drawer scrims, found ${scrims}`);
  assert.deepEqual(offenders, [], "every scrim must use bg-overlay");
});

/**
 * Locks the token bridge: a colour may be authored in tokens.css yet still render
 * as nothing, because Tailwind v4 only generates utilities for names declared in
 * @theme inline. This bug hid the active sidebar item entirely.
 * 锁定令牌桥接:颜色即使写在 tokens.css 里,若未在 @theme inline 中声明,Tailwind v4
 * 也不会生成对应工具类,选中态因此完全不可见(本次缺陷的根因)。
 */

const colorBlock = block(globals, "@theme inline");
const mapped = new Set(
  [...colorBlock.matchAll(/--color-([a-z0-9-]+)\s*:/g)].map((m) => m[1]),
);
const defined = new Set(
  [...tokens.matchAll(/^\s*--color-([a-z0-9-]+)\s*:/gm)].map((m) => m[1]),
);

function tsxSources() {
  const files = [];
  for (const dir of ["components", "pages", "layouts"]) {
    const base = new URL(`../src/${dir}/`, import.meta.url);
    let names;
    try {
      names = readdirSync(base, { recursive: true });
    } catch {
      continue;
    }
    for (const name of names) {
      if (String(name).endsWith(".tsx"))
        files.push({ path: String(name), source: readFileSync(new URL(name, base), "utf8") });
    }
  }
  return files;
}

const sources = tsxSources();

test("every tokens.css colour used as a utility is mapped in @theme inline", () => {
  const utility = /(?:^|[\s"'`:{(])(?:bg|text|border|ring|outline|fill|stroke|from|to|via|decoration|divide)-([a-z][a-z0-9-]*)(?=[\s"'`;)}]|\/)/g;
  const unmapped = [];
  for (const { path, source } of sources) {
    for (const match of source.matchAll(utility)) {
      const name = match[1];
      if (defined.has(name) && !mapped.has(name))
        unmapped.push(`${path} → ${name} (defined in tokens.css, not in @theme inline)`);
    }
  }
  assert.deepEqual(unmapped, [], "bridge every authored colour you consume");
});

test("sidebar selected item is styled by tokens, not by a bare utility", () => {
  const sidebar = sources.find(({ path }) => path.endsWith("Sidebar.tsx"));
  assert.ok(sidebar, "Sidebar.tsx must exist");
  for (const name of ["sidebar-active", "sidebar-active-ink", "sidebar-hover", "sidebar-indicator"])
    assert.ok(defined.has(name), `--color-${name} must be authored in tokens.css`);
  for (const name of ["sidebar-active", "sidebar-active-ink", "sidebar-hover", "sidebar-indicator"])
    assert.ok(mapped.has(name), `--color-${name} must be mapped in @theme inline`);
  assert.match(sidebar.source, /isActive\s*\?\s*"bg-sidebar-active text-sidebar-active-ink"/);
  assert.match(sidebar.source, /bg-sidebar-indicator/);
  // The brand block may sit on white text; the nav item states must not.
  // 品牌区可以直书白色文字;导航条目状态必须走令牌。
  assert.doesNotMatch(
    sidebar.source,
    /bg-sidebar-active text-white/,
    "active item must resolve its ink from --color-sidebar-active-ink",
  );
  assert.doesNotMatch(
    sidebar.source,
    /hover:bg-white\//,
    "hover fill must come from --color-sidebar-hover, not a hardcoded white alpha",
  );
});

test("current language in the menu is visibly marked", () => {
  const header = sources.find(({ path }) => path.endsWith("Header.tsx"));
  assert.ok(header, "Header.tsx must exist");
  assert.match(
    header.source,
    /aria-current=\{item\.code === locale \? "true" : undefined\}[\s\S]{0,400}<Check/,
    "the active language entry needs a visible indicator, not only aria-current",
  );
});
