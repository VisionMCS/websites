import type { Cart, CartLine, CheckoutResult, Product } from "./types";

/**
 * Commerce SDK — the backend contract.
 * 电商 SDK —— 后端契约。
 *
 * Every adapter (local demo, Shopify, commercetools, bespoke REST, ...) must
 * implement this interface. The React layer and UI only ever talk to a
 * `CommerceProvider`, never to a concrete backend, so swapping providers is a
 * configuration change rather than a code change.
 * 所有适配器都必须实现该接口；UI 只依赖本接口，切换后端只是改配置。
 *
 * All methods are `async` even for the local adapter so that network-backed
 * backends (Shopify Storefront API) fit the exact same call sites.
 * 全部方法为异步，网络后端可用同一批调用点。
 */
export interface CommerceProvider {
  /** Stable identifier, e.g. "local" | "shopify". / 稳定标识。 */
  readonly id: string;

  /** Human-readable backend name for status badges / logging. */
  readonly label: string;

  /** Whether this backend is fully configured and safe to call. */
  readonly ready: boolean;

  // ── Catalog 商品目录 ────────────────────────────────────────────────
  listProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | null>;

  // ── Cart 购物车 ────────────────────────────────────────────────────
  createCart(): Promise<Cart>;
  getCart(cartId: string): Promise<Cart | null>;
  addLine(cartId: string, input: AddLineInput): Promise<Cart>;
  updateLine(cartId: string, lineId: string, quantity: number): Promise<Cart>;
  removeLine(cartId: string, lineId: string): Promise<Cart>;
  clearCart(cartId: string): Promise<Cart>;

  // ── Checkout 结算 ──────────────────────────────────────────────────
  checkout(cart: Cart): Promise<CheckoutResult>;
}

/** Input for adding a configured product to a cart. */
export interface AddLineInput {
  productId: string;
  /** Chosen option values keyed by option key. / 按选项键存放所选值。 */
  selections: Record<string, string>;
  quantity: number;
}

export type { CartLine };
