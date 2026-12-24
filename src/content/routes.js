import registry from "../pages/registry.json" with { type: "json" };
const segment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function validateConfig(config) {
  if (
    !config.locales.length ||
    !config.locales.some((item) => item.code === config.defaultLocale)
  )
    throw new Error("Invalid defaultLocale");
  const codes = new Set();
  const prefixes = new Set();
  for (const entry of config.locales) {
    if (
      !/^[a-zA-Z]{2,8}(?:-[a-zA-Z0-9]{2,8})*$/.test(entry.code) ||
      codes.has(entry.code)
    )
      throw new Error("Invalid or duplicate locale code");
    // The default locale is served without a prefix, so it may carry an empty
    // prefix token; every other locale must have a unique safe path segment.
    // 默认语言无前缀输出，因此允许空前缀令牌；其余语言必须拥有唯一且安全的路径段。
    if (entry.code !== config.defaultLocale) {
      // Only the default locale is served without a prefix. 只有默认语言无前缀输出。
      if (!segment.test(entry.prefix))
        throw new Error(
          `Locale "${entry.code}" needs a non-empty path prefix (for example ` +
            `"${entry.code.slice(0, 2)}"); only the default locale ` +
            `"${config.defaultLocale}" is served without one. When you change ` +
            `defaultLocale, swap the prefixes so the new default owns "".`,
        );
      if (prefixes.has(entry.prefix))
        throw new Error(
          `Duplicate locale prefix "${entry.prefix}" used by "${entry.code}"`,
        );
      prefixes.add(entry.prefix);
    }
    codes.add(entry.code);
  }
}
export function routePath(
  config,
  locale,
  page = "home",
  project = "",
  definitions = registry,
) {
  validateConfig(config);
  const entry = config.locales.find((item) => item.code === locale);
  if (!entry) throw new Error(`Unknown locale: ${locale}`);
  const definition = definitions.find((item) => item.id === page);
  if (!definition) throw new Error(`Unknown page: ${page}`);
  let path = definition.path;
  if (path.includes("{id}")) {
    if (!segment.test(project)) throw new Error("Invalid content slug");
    path = path.replace("{id}", project);
  }
  if (
    path &&
    (!path.endsWith("/") ||
      !path
        .slice(0, -1)
        .split("/")
        .every((value) => segment.test(value)))
  )
    throw new Error("Invalid page path");
  return `${locale === config.defaultLocale ? "" : entry.prefix + "/"}${path}`;
}
export function rootPrefix(path) {
  return "../".repeat(path.split("/").filter(Boolean).length) || "./";
}
