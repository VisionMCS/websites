/**
 * Commerce SDK — canonical domain types.
 * 电商 SDK —— 规范化领域类型。
 *
 * These types are the stable contract the whole app is written against. Any
 * backend (a local demo, Shopify, commercetools, a bespoke REST API, ...) maps
 * its own payload into / out of these shapes. UI components must only ever see
 * these, never a provider's raw response, so swapping the backend is a
 * drop-in change. 整个应用只依赖这里定义的契约；任何后端把自己的数据映射成这些形状，
 * UI 永远只见到这些类型，因此更换后端只是替换适配器。
 */

export type CurrencyCode = "USD" | "EUR" | "KRW";

/** A monetary amount in its own currency. / 以自身币种表示的金额。 */
export interface Money {
  amount: number;
  code: CurrencyCode;
}

/** How much one unit of a currency costs, expressed in USD. / 相对 USD 的换算率。 */
export const RATES: Record<CurrencyCode, number> = { USD: 1, EUR: 0.9, KRW: 1350 };

export function convert(amount: number, from: CurrencyCode, to: CurrencyCode): number {
  if (amount == null || Number.isNaN(amount)) return 0;
  const usd = amount / (RATES[from] ?? 1);
  return Math.round(usd * (RATES[to] ?? 1));
}

export function formatMoney(m: Money, display: CurrencyCode): string {
  const value = display === m.code ? m.amount : convert(m.amount, m.code, display);
  const symbol = m.code === "KRW" || display === "KRW" ? "₩" : display === "EUR" ? "€" : "$";
  if (display === "KRW") return `${symbol} ${Math.round(value).toLocaleString("en-US")}`;
  return `${symbol} ${value.toFixed(2)}`;
}

/** An option group exposed to the shopper (Size, Frame, Paper, ...). / 面向顾客的选项组。 */
export interface OptionDef {
  /** Stable machine key, e.g. "size". / 机器可读键。 */
  key: string;
  /** Human label, e.g. "Size". / 展示名。 */
  label: string;
  values: string[];
}

/** A purchasable item. / 可购买的商品。 */
export interface Product {
  /** Provider-agnostic stable id (stringified index for the local demo). */
  id: string;
  title: string;
  artist: string;
  year: number;
  description: string;
  /** Base price in the store currency (USD for this catalog). */
  price: Money;
  options: OptionDef[];
  /** Which option keys are required to form a line item (e.g. size + frame). */
  selects: string[];
  /** Optional provider-specific passthrough (handle, gid, sku, metafields...). */
  raw?: unknown;
}

/** One configured product the shopper added. / 顾客加入的一条已配置商品。 */
export interface CartLine {
  id: string;
  productId: string;
  title: string;
  /** Chosen option values keyed by option key, e.g. { size: "A3", frame: "Classic Frame" }. */
  selections: Record<string, string>;
  quantity: number;
  unitPrice: Money;
  /** Thumbnail index into the contact-sheet, demo-only hint. / 仅本地演示用到的缩略图序号。 */
  artworkIndex?: number;
}

/** A shopping cart / remote cart handle. / 购物车（可映射远端 cart id）。 */
export interface Cart {
  id: string;
  lines: CartLine[];
}

/** Result of a checkout call. / 结算结果。 */
export interface CheckoutResult {
  ok: boolean;
  /** For hosted providers: the redirect URL to the remote checkout. */
  redirectUrl?: string;
  /** For local/demo: a synthetic order id. / 本地演示生成的订单号。 */
  orderId?: string;
  total?: Money;
  message: string;
}

/** Structured, catchable error thrown by any provider. / 任何适配器抛出的结构化错误。 */
export class CommerceError extends Error {
  readonly code: string;
  readonly retryable: boolean;
  constructor(code: string, message: string, retryable = false) {
    super(message);
    this.name = "CommerceError";
    this.code = code;
    this.retryable = retryable;
  }
}
