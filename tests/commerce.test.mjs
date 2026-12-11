import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (p) => readFile(new URL(p, root), "utf8");
const exists = (p) => access(new URL(p, root)).then(() => true, () => false);

const FILES = [
  "src/commerce/types.ts",
  "src/commerce/provider.ts",
  "src/commerce/client.ts",
  "src/commerce/config.ts",
  "src/commerce/index.ts",
  "src/commerce/react.tsx",
  "src/commerce/providers/local.ts",
  "src/commerce/providers/shopify.ts",
];

test("commerce SDK module files are all present", async () => {
  for (const f of FILES) assert.ok(await exists(f), `missing ${f}`);
});

test("provider contract defines the full commerce surface", async () => {
  const src = await read("src/commerce/provider.ts");
  for (const m of ["listProducts", "getProduct", "createCart", "getCart", "addLine", "updateLine", "removeLine", "clearCart", "checkout"]) {
    assert.match(src, new RegExp(`\\b${m}\\b`), `contract missing ${m}`);
  }
  assert.match(src, /export interface CommerceProvider/);
});

test("client factory selects providers and defaults to local", async () => {
  const client = await read("src/commerce/client.ts");
  assert.match(client, /case "shopify"[\s\S]*ShopifyCommerceProvider/);
  assert.match(client, /new LocalCommerceProvider\(\)/);
  const cfg = await read("src/commerce/config.ts");
  assert.match(cfg, /VITE_COMMERCE_PROVIDER/);
  // default provider must be local when env is absent
  assert.match(cfg, /\?\?\s*"local"/);
});

test("shopify adapter targets the Storefront API and is inert without config", async () => {
  const src = await read("src/commerce/providers/shopify.ts");
  assert.match(src, /graphql\.json/);
  assert.match(src, /X-Shopify-Storefront-Access-Token/);
  assert.match(src, /cartLinesAdd|cartCreate/);
  assert.match(src, /webCheckoutUrl/);
  // ready is gated on domain + token
  assert.match(src, /Boolean\(this\.cfg\.storeDomain && this\.cfg\.storefrontAccessToken\)/);
});

test("local adapter preserves merge-by-product+size+frame and qty cap", async () => {
  const src = await read("src/commerce/providers/local.ts");
  assert.match(src, /Math\.min\(MAX_QTY/);
  assert.match(src, /existing\.quantity \+/);
  assert.match(src, /l\.selections\.size === size && l\.selections\.frame === frame/);
});

test("app is wired to the SDK as the cart source of truth", async () => {
  const app = await read("src/App.tsx");
  assert.match(app, /useCommerce\(\)/);
  assert.ok(!/mergeBag/.test(app), "App no longer uses the old local bag helper");
  const detail = await read("src/pages/PrintDetailPage.tsx");
  assert.match(detail, /commerce\.add\(/);
  const main = await read("src/main.tsx");
  assert.match(main, /<CommerceAppProvider>/);
  const cart = await read("src/pages/CartPage.tsx");
  assert.match(cart, /useCommerce\(\)/);
  assert.match(cart, /checkout\(\)/);
});

test("env typing exposes the commerce switches and no secret is committed", async () => {
  // The deploy pipeline strips .env* from the build, so the contract must live in
  // shipped source, not only in the local .env.example template.
  const dts = await read("src/vite-env.d.ts");
  assert.match(dts, /VITE_COMMERCE_PROVIDER/);
  assert.match(dts, /VITE_SHOPIFY_STOREFRONT_TOKEN/);
  const cfg = await read("src/commerce/config.ts");
  assert.match(cfg, /VITE_SHOPIFY_STORE_DOMAIN/);
  assert.ok(!(await exists(".env")), "no real .env committed");
});
