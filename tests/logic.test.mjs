import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import registry from "../src/pages/registry.json" with { type: "json" };
import navigation from "../src/content/navigation.json" with { type: "json" };
import config from "../src/content/config.json" with { type: "json" };
import { routePath, validateConfig, rootPrefix } from "../src/content/routes.js";
import { DATA, expandPages } from "../src/pages/definitions.js";
import { searchRecords, filterBy, applyFilters } from "../src/lib/filters.js";
import { sortRecords } from "../src/lib/sort.js";
import { paginate, pageCount } from "../src/lib/paginate.js";

test("search filters case-insensitively across given keys", () => {
  const rows = [
    { name: "Ada Lovelace", company: "Analytical" },
    { name: "Bob", company: "Zeta" },
  ];
  assert.equal(searchRecords(rows, "ada", ["name"]).length, 1);
  assert.equal(searchRecords(rows, "ZETA", ["company"]).length, 1);
  assert.equal(searchRecords(rows, "", ["name"]).length, 2);
});

test("filterBy passes through empty and 'all' selections", () => {
  const rows = [
    { status: "active" },
    { status: "archived" },
  ];
  assert.equal(filterBy(rows, "status", []).length, 2);
  assert.equal(filterBy(rows, "status", ["all"]).length, 2);
  assert.equal(filterBy(rows, "status", ["active"]).length, 1);
});

test("applyFilters composes search and field filters", () => {
  const rows = [
    { name: "Alpha", status: "active", company: "X" },
    { name: "Beta", status: "archived", company: "Y" },
    { name: "Alpha-two", status: "archived", company: "Z" },
  ];
  const result = applyFilters(rows, {
    query: "alpha",
    searchKeys: ["name"],
    filters: { status: ["archived"] },
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "Alpha-two");
});

test("sortRecords sorts and stays stable for ties", () => {
  const rows = [
    { name: "b", value: 2 },
    { name: "a", value: 2 },
    { name: "c", value: 1 },
  ];
  assert.deepEqual(
    sortRecords(rows, (r) => r.name).map((r) => r.name),
    ["a", "b", "c"],
  );
  assert.deepEqual(
    sortRecords(rows, (r) => r.value, "desc").map((r) => r.name),
    ["b", "a", "c"],
  );
});

test("paginate clamps the page and reports ranges", () => {
  const rows = Array.from({ length: 25 }, (_, i) => ({ id: i }));
  assert.equal(pageCount(25, 8), 4);
  const first = paginate(rows, 1, 8);
  assert.equal(first.rows.length, 8);
  const last = paginate(rows, 99, 8);
  assert.equal(last.page, 4);
  assert.equal(last.rows.length, 1);
});

test("navigation pages and registry agree", () => {
  const pages = new Set(registry.map((entry) => entry.id));
  validateConfig(config);
  for (const section of navigation.sections)
    for (const item of section.items)
      assert.ok(pages.has(item.page), `nav points to unknown page ${item.page}`);
});

test("registry detail routes resolve to real data records per language", () => {
  for (const entry of registry) {
    if (!entry.collection) continue;
    const name = entry.collection.replace("data.", "");
    const records = DATA[name];
    assert.ok(Array.isArray(records) && records.length > 0, `empty ${name}`);
    for (const { code } of config.locales) {
      const prefix = code === config.defaultLocale ? "" : `${entry.prefix ?? ""}`;
      const localeEntry = config.locales.find((item) => item.code === code);
      const expectedPrefix =
        code === config.defaultLocale ? "" : `${localeEntry.prefix}/`;
      for (const record of records) {
        const path = routePath(config, code, entry.id, record.id);
        assert.equal(
          path,
          `${expectedPrefix}${entry.path.replace("{id}", record.id)}`,
        );
        assert.equal(
          rootPrefix(path),
          "../".repeat(path.split("/").filter(Boolean).length) || "./",
        );
      }
    }
  }
});

test("expandPages yields one dashboard, list and detail page per language", async () => {
  const dict = JSON.parse(
    await readFile(
      new URL(`../src/content/locales/${config.defaultLocale}.json`, import.meta.url),
      "utf8",
    ),
  );
  const pages = expandPages(dict, registry);
  assert.ok(pages.some((p) => p.page === "dashboard" && p.id === ""));
  assert.ok(pages.some((p) => p.page === "contacts" && p.id === ""));
  assert.ok(pages.some((p) => p.page === "contact" && p.id === DATA.contacts[0].id));
});

test("switching the default language only needs a prefix swap in config", () => {
  // Documented recipe / 已记录的做法: the new default owns the empty prefix and the
  // demoted locale takes a real path segment. No page or dictionary rewrite.
  const swapped = {
    defaultLocale: "zh-CN",
    locales: [
      { code: "zh-CN", label: "简体中文", prefix: "" },
      { code: "en-US", label: "English", prefix: "en" },
    ],
  };
  validateConfig(swapped);
  assert.equal(routePath(swapped, "zh-CN", "deals"), "deals/");
  assert.equal(routePath(swapped, "en-US", "deals"), "en/deals/");

  // Forgetting the swap must fail with an actionable message / 忘记交换时报可操作提示。
  const stale = {
    defaultLocale: "zh-CN",
    locales: [
      { code: "en-US", label: "English", prefix: "" },
      { code: "zh-CN", label: "简体中文", prefix: "zh" },
    ],
  };
  assert.throws(() => validateConfig(stale), /needs a non-empty path prefix/);
});
