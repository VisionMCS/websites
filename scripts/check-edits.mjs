import { cp, mkdtemp, symlink, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

/**
 * Second-pass customization check. Copies the project into an isolated fixture,
 * applies the six approved "change without rewriting pages" scenarios, then runs
 * `pnpm test` and `pnpm build` there. Requires node_modules (cloud builder).
 * 二次定制自检:把工程拷进隔离夹具,应用六种"无需重写页面"的改动场景,再在夹具内跑
 * pnpm test 与 pnpm build。依赖 node_modules(由云 Builder 提供)。
 */
const fixture = await mkdtemp(join(tmpdir(), "admin-crm-edits-"));
const readJson = async (path) =>
  JSON.parse(await readFile(join(fixture, path), "utf8"));
const writeJson = (path, value) =>
  writeFile(join(fixture, path), JSON.stringify(value, null, 2) + "\n");

try {
  for (const path of [
    "src",
    "scripts",
    "tests",
    "public",
    "package.json",
    "template.json",
    "ASSET-CREDITS.json",
    "tsconfig.json",
    "vite.config.ts",
    "index.html",
  ])
    await cp(resolve(path), join(fixture, path), { recursive: true });
  await symlink(resolve("node_modules"), join(fixture, "node_modules"), "dir");

  // 1) Change the default language. 切换默认语言。
  const config = await readJson("src/content/config.json");
  config.defaultLocale = "zh-CN";
  await writeJson("src/content/config.json", config);

  // 2) Change brand + logo reference. 更换品牌。
  const brand = await readJson("src/content/brand.json");
  brand.name = "Acme Ops";
  brand.shortName = "Acme";
  await writeJson("src/content/brand.json", brand);

  // 3) Recolour the theme by editing tokens only. 仅改令牌换主色。
  const tokens = await readFile(join(fixture, "src/styles/tokens.css"), "utf8");
  await writeFile(
    join(fixture, "src/styles/tokens.css"),
    tokens.replace("--color-brand: #4f46e5;", "--color-brand: #0d9488;"),
  );

  // 4) Add a navigation item (reusing an existing page) + its label keys. 增导航项。
  const nav = await readJson("src/content/navigation.json");
  nav.sections[0].items.push({
    id: "reports-shortcut",
    labelKey: "nav.reports",
    iconKey: "bar-chart",
    page: "reports",
  });
  await writeJson("src/content/navigation.json", nav);

  // 5) Add a mock record to the language-neutral data. 新增一条演示记录。
  const contacts = await readJson("src/content/data/contacts.json");
  contacts.push({
    ...structuredClone(contacts[0]),
    id: "c-new",
    name: "Added Contact",
    company: "Fixture Co",
  });
  await writeJson("src/content/data/contacts.json", contacts);

  // 6) Restrict to a single language by removing other dictionaries. 仅保留单语言。
  const onlyDefault = { defaultLocale: "zh-CN", locales: [{ code: "zh-CN", label: "中文", prefix: "" }] };
  await writeJson("src/content/config.json", onlyDefault);
  for (const code of ["en-US", "ko-KR"])
    await rm(join(fixture, `src/content/locales/${code}.json`));

  for (const command of ["test", "build"]) {
    const result = spawnSync("pnpm", [command], {
      cwd: fixture,
      encoding: "utf8",
    });
    if (result.status !== 0) {
      console.error(result.stdout);
      console.error(result.stderr);
      throw new Error(`check-edits: pnpm ${command} failed after customization`);
    }
  }

  // The single-language build must still emit pages and one added contact page.
  const dist = await readFile(join(fixture, "dist/contacts/c-new/index.html"), "utf8");
  assert.match(dist, /Added Contact/);
  console.log("check-edits: all six customizations built without page rewrites");
} finally {
  await rm(fixture, { recursive: true, force: true });
}
