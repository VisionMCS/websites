import catalog from "../../data/catalog.json";
import type { CommerceProvider, AddLineInput } from "../provider";
import type { Cart, CartLine, CheckoutResult, Money, OptionDef, Product } from "../types";
import { CommerceError } from "../types";

/** Base currency of this catalog. / 本目录基准币种。 */
const BASE: Money["code"] = "USD";
const MAX_QTY = 9;
const DESC_SUFFIX: string = catalog.descSuffix;

/** Map catalog option groups (PascalCase) to stable lower-case keys. */
const OPTION_KEYS: Record<string, string> = {
  Paper: "paper",
  Size: "size",
  Signature: "signature",
  Frame: "frame",
};

function buildProducts(): Product[] {
  const opts = catalog.opts as unknown as Record<string, string[]>;
  const options: OptionDef[] = Object.keys(opts).map((rawKey) => ({
    key: OPTION_KEYS[rawKey] ?? rawKey.toLowerCase(),
    label: rawKey,
    values: opts[rawKey],
  }));
  return catalog.prints.map((p, i) => ({
    id: String(i),
    title: p.t,
    artist: p.a,
    year: p.y,
    description: p.d + DESC_SUFFIX,
    price: { amount: p.p, code: BASE },
    options,
    selects: ["size", "frame"],
    raw: { artworkIndex: i },
  }));
}

/**
 * Local, dependency-free commerce provider.
 * 本地无依赖电商适配器。
 *
 * Drives the storefront from the bundled `catalog.json` and keeps carts in
 * memory. Behaves exactly like the previous hand-rolled bag logic
 * (merge by product + size + frame, cap quantity at 9) so the UI is unchanged,
 * while exercising the full provider contract so the code path is identical to
 * a remote backend.
 */
export class LocalCommerceProvider implements CommerceProvider {
  readonly id = "local";
  readonly label = "Local catalog (demo)";
  readonly ready = true;

  private readonly products = buildProducts();
  private readonly carts = new Map<string, Cart>();
  private seq = 0;

  private product(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  async listProducts(): Promise<Product[]> {
    return this.products.map((p) => ({ ...p }));
  }

  async getProduct(id: string): Promise<Product | null> {
    const p = this.product(id);
    return p ? { ...p } : null;
  }

  async createCart(): Promise<Cart> {
    const cart: Cart = { id: `local-cart-${++this.seq}`, lines: [] };
    this.carts.set(cart.id, cart);
    return this.clone(cart);
  }

  async getCart(cartId: string): Promise<Cart | null> {
    const c = this.carts.get(cartId);
    return c ? this.clone(c) : null;
  }

  async addLine(cartId: string, input: AddLineInput): Promise<Cart> {
    const cart = this.carts.get(cartId) ?? (await this.createCartRaw(cartId));
    const product = this.product(input.productId);
    if (!product) throw new CommerceError("unknown_product", `No product ${input.productId}`);

    const size = input.selections.size ?? product.options.find((o) => o.key === "size")?.values[0] ?? "";
    const frame = input.selections.frame ?? product.options.find((o) => o.key === "frame")?.values[0] ?? "";

    const existing = cart.lines.find(
      (l) => l.productId === input.productId && l.selections.size === size && l.selections.frame === frame,
    );
    if (existing) {
      existing.quantity = Math.min(MAX_QTY, existing.quantity + Math.max(1, input.quantity));
    } else {
      const line: CartLine = {
        id: `line-${++this.seq}`,
        productId: product.id,
        title: product.title,
        selections: { ...input.selections, size, frame },
        quantity: Math.min(MAX_QTY, Math.max(1, input.quantity)),
        unitPrice: { ...product.price },
        artworkIndex: (product.raw as { artworkIndex?: number } | undefined)?.artworkIndex,
      };
      cart.lines.push(line);
    }
    return this.clone(cart);
  }

  async updateLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
    const cart = this.mustGet(cartId);
    const line = cart.lines.find((l) => l.id === lineId);
    if (!line) throw new CommerceError("unknown_line", `No line ${lineId}`);
    const q = Math.max(0, Math.min(MAX_QTY, quantity));
    if (q === 0) cart.lines = cart.lines.filter((l) => l.id !== lineId);
    else line.quantity = q;
    return this.clone(cart);
  }

  async removeLine(cartId: string, lineId: string): Promise<Cart> {
    const cart = this.mustGet(cartId);
    cart.lines = cart.lines.filter((l) => l.id !== lineId);
    return this.clone(cart);
  }

  async clearCart(cartId: string): Promise<Cart> {
    const cart = this.mustGet(cartId);
    cart.lines = [];
    return this.clone(cart);
  }

  async checkout(cart: Cart): Promise<CheckoutResult> {
    if (!cart.lines.length) throw new CommerceError("empty_cart", "Cannot check out an empty cart.");
    const total = cart.lines.reduce((s, l) => s + l.unitPrice.amount * l.quantity, 0);
    const orderId = `LN-${Date.now().toString(36).toUpperCase()}`;
    return {
      ok: true,
      orderId,
      total: { amount: total, code: BASE },
      message: `Demo order ${orderId} created locally. Connect a Shopify Storefront API credential to place real orders.`,
    };
  }

  // ── helpers ────────────────────────────────────────────────────────
  private async createCartRaw(id: string): Promise<Cart> {
    const cart: Cart = { id, lines: [] };
    this.carts.set(id, cart);
    return cart;
  }
  private mustGet(cartId: string): Cart {
    const c = this.carts.get(cartId);
    if (!c) throw new CommerceError("unknown_cart", `No cart ${cartId}`);
    return c;
  }
  private clone(c: Cart): Cart {
    return { id: c.id, lines: c.lines.map((l) => ({ ...l, selections: { ...l.selections }, unitPrice: { ...l.unitPrice } })) };
  }
}
