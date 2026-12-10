import type { ShopifyConfig } from "./providers/shopify";

export type CommerceProviderName = "local" | "shopify";

export interface CommerceSettings {
  provider: CommerceProviderName;
  shopify: ShopifyConfig;
}

/** Minimal shape of `import.meta.env` we rely on. */
interface EnvLike {
  VITE_COMMERCE_PROVIDER?: string;
  VITE_SHOPIFY_STORE_DOMAIN?: string;
  VITE_SHOPIFY_STOREFRONT_TOKEN?: string;
  VITE_SHOPIFY_API_VERSION?: string;
}

/**
 * Resolve commerce settings from environment, defaulting to the local demo.
 * 从环境变量解析电商配置，默认使用本地演示后端。
 *
 * Switching to Shopify later is purely a config change (no code edits):
 *   VITE_COMMERCE_PROVIDER=shopify
 *   VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
 *   VITE_SHOPIFY_STOREFRONT_TOKEN=public-storefront-token
 */
export function resolveSettings(env: EnvLike): CommerceSettings {
  const raw = (env.VITE_COMMERCE_PROVIDER ?? "local").trim().toLowerCase();
  const provider: CommerceProviderName = raw === "shopify" ? "shopify" : "local";
  return {
    provider,
    shopify: {
      storeDomain: env.VITE_SHOPIFY_STORE_DOMAIN || undefined,
      storefrontAccessToken: env.VITE_SHOPIFY_STOREFRONT_TOKEN || undefined,
      apiVersion: env.VITE_SHOPIFY_API_VERSION || undefined,
    },
  };
}
