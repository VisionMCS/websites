/**
 * Commerce SDK public entry point.
 * 电商 SDK 对外入口。
 *
 * App code should import only from `../commerce` (or `./commerce`), never from
 * an individual provider, so the backend stays swappable.
 * 应用代码只从本入口导入，绝不直接引用具体适配器，保证后端可整体替换。
 */
export * from "./types";
export type { CommerceProvider, AddLineInput } from "./provider";
export { createCommerceProvider } from "./client";
export { resolveSettings } from "./config";
export type { CommerceSettings, CommerceProviderName } from "./config";
export { LocalCommerceProvider } from "./providers/local";
export { ShopifyCommerceProvider } from "./providers/shopify";
export type { ShopifyConfig } from "./providers/shopify";
export { CommerceProvider as CommerceAppProvider, useCommerce } from "./react";
