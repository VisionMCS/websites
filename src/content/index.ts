import config from "./config.json";
import businessData from "./business.json";
import brandData from "./brand.json";
import navigationData from "./navigation.json";
import type { NavSection, SiteContent, BusinessConfig } from "./types";
import { routePath, rootPrefix, validateConfig } from "./routes.js";
import { sharedData, usersById, contactsById } from "./data";

const modules = import.meta.glob<{ default: SiteContent }>(
  "./locales/*.json",
  { eager: true },
);
export const dictionaries: Record<string, SiteContent> = Object.fromEntries(
  Object.entries(modules).map(([path, module]) => [
    path.slice("./locales/".length, -".json".length),
    module.default,
  ]),
);

export const business = businessData as BusinessConfig;
export const brand = brandData as {
  name: string;
  shortName: string;
  legalName: string;
  logo: { src: string; alt: string };
  copyright: string;
  tagline: string;
};
export const navigation = navigationData as { sections: NavSection[] };
export const data = sharedData;
export { usersById, contactsById };

validateConfig(config);
for (const entry of config.locales) {
  if (!dictionaries[entry.code])
    throw new Error(`Missing locale: ${entry.code}`);
}

export const locales = config.locales;
export let locale = config.defaultLocale;
export let site = dictionaries[locale]!;
export let page = "dashboard";
export let recordId = "";
export let relativeRoot = "./";

export function configurePage(language: string, kind: string, id = "") {
  if (!dictionaries[language]) throw new Error(`Missing locale: ${language}`);
  const path = routePath(config, language, kind, id);
  locale = language;
  site = dictionaries[language]!;
  page = kind;
  recordId = id;
  relativeRoot = rootPrefix(path);
}

if (typeof document !== "undefined") {
  const data = document.documentElement.dataset;
  configurePage(
    document.documentElement.lang,
    data.page ?? "dashboard",
    data.project ?? "",
  );
}

export const asset = (path: string) => `${relativeRoot}${path}`;
export const localizedPath = (
  language: string,
  kind = page,
  id = recordId,
) => `${relativeRoot}${routePath(config, language, kind, id)}`;
export { routePath, config };
export type { Project } from "./types";
