import { resolve, sep } from "node:path";
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
export function outputFile(root, path) {
  if (
    path &&
    (!path.endsWith("/") ||
      !path
        .slice(0, -1)
        .split("/")
        .every((value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)))
  )
    throw new Error("Invalid output path");
  const base = resolve(root);
  const file = resolve(base, path, "index.html");
  if (!file.startsWith(base + sep))
    throw new Error("Output escapes build directory");
  return file;
}
export function renderHtml(shell, page) {
  return shell
    .replace(
      /<html[^>]*>/,
      () =>
        `<html lang="${escape(page.locale)}" data-page="${escape(page.page)}" data-project="${escape(page.id)}">`,
    )
    .replace(
      /<title>[^<]*<\/title>/,
      () => `<title>${escape(page.title)}</title>`,
    )
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      () => `<meta name="description" content="${escape(page.description)}" />`,
    )
    .replaceAll('"./assets/', () => `"${page.root}assets/`)
    .replace(/(?:\.\/|\/)favicon\.svg/g, () => `${page.root}favicon.svg`)
    // The layout SDK ships from public/, so every generated page must point it at
    // the version root regardless of how deep the page path is. Relative and
    // Vite-absolute forms are both tolerated.
    // 布局 SDK 来自 public/，每个生成页面都要指向站点根目录；同时兼容相对与
    // Vite 绝对写法。
    .replace(/(?:\.\/|\/)website-sdk\.js/, () => `${page.root}website-sdk.js`)
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${page.html}</div>`,
    );
}
