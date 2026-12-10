/// <reference types="vite/client" />

/**
 * Commerce SDK environment configuration (all optional; defaults to local).
 * 电商 SDK 环境变量（全部可选，默认走本地演示后端）。
 */
interface ImportMetaEnv {
  readonly VITE_COMMERCE_PROVIDER?: "local" | "shopify";
  readonly VITE_SHOPIFY_STORE_DOMAIN?: string;
  readonly VITE_SHOPIFY_STOREFRONT_TOKEN?: string;
  readonly VITE_SHOPIFY_API_VERSION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
