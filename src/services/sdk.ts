// ============================================================================
// 电商能力适配层 / Commerce SDK adapter
// ----------------------------------------------------------------------------
// 把"会真正产生外部副作用"的动作（购物袋同步、下单、订阅、联系）统一收到这一层。
// 默认注入 `prototypeSDK`：保持诚实的前端原型行为——购物袋仅本地持久化，下单/订阅/
// 联系不产生任何真实网络请求，只返回 `prototype:true`，UI 据此展示"原型演示"提示。
//
// 接入后端 SDK 时，宿主（或后端注入的脚本）在应用水合前调用 `configureCommerceSDK`
// 传入实现真实接口的对象即可；本层也自动探测全局 `globalThis.__LUMIERE_SDK__`，
// 这样后端可以只挂一个全局脚本而无需重新构建前端。UI 侧永远只依赖下面的接口类型，
// 不直接触碰具体实现。
//
// Route side-effectful actions (bag sync, order placement, newsletter subscribe,
// contact) through one seam. The default `prototypeSDK` keeps the honest front-end
// prototype: the bag is local only, and place-order / subscribe / contact make no
// network calls and resolve `prototype: true`. Wire a real backend SDK by calling
// `configureCommerceSDK(...)` before hydration, or by exposing it on
// `globalThis.__LUMIERE_SDK__`. UI code depends only on the `CommerceSDK` type.
// ============================================================================
import {
  addToBag as localAddToBag,
  type CartItem,
} from "../content/cart";

export type OrderLine = {
  id: string;
  name: string;
  price: string;
  size: string;
  qty: number;
};

export type OrderPayload = {
  lines: OrderLine[];
  total: string;
  currency: string;
  count: number;
};

export type OrderResult = {
  /** false when a real backend rejected/failed the request. */
  ok: boolean;
  /** true only for the built-in prototype (no order was created). */
  prototype?: boolean;
  /** backend order id, when a real SDK completes an order. */
  orderId?: string;
  /** human-readable error surfaced by a real SDK. */
  error?: string;
};

export type SubscribeResult = OrderResult;
export type ContactResult = OrderResult;

export type ContactPayload = {
  email?: string;
  message?: string;
};

export interface CommerceSDK {
  addToBag(item: Omit<CartItem, "qty">, qty?: number): void | Promise<void>;
  placeOrder(payload: OrderPayload): Promise<OrderResult>;
  subscribe(email: string): Promise<SubscribeResult>;
  sendContact(payload: ContactPayload): Promise<ContactResult>;
}

// Default implementation. Cart persists locally; the rest are honest no-ops that
// report `prototype: true` so the UI never implies a real order/subscription.
export const prototypeSDK: CommerceSDK = {
  addToBag(item, qty) {
    localAddToBag(item, qty);
  },
  async placeOrder() {
    return { ok: true, prototype: true };
  },
  async subscribe() {
    return { ok: true, prototype: true };
  },
  async sendContact() {
    return { ok: true, prototype: true };
  },
};

let current: CommerceSDK = prototypeSDK;

/** Swap in a backend-provided SDK (call before React hydration for best results). */
export function configureCommerceSDK(sdk: Partial<CommerceSDK>): void {
  current = { ...prototypeSDK, ...sdk };
}

/** The active SDK every UI action calls through. */
export function getSDK(): CommerceSDK {
  if (current === prototypeSDK && typeof globalThis !== "undefined") {
    const external = (globalThis as Record<string, unknown>)[
      "__LUMIERE_SDK__"
    ] as Partial<CommerceSDK> | undefined;
    if (external) configureCommerceSDK(external);
  }
  return current;
}

/** True when running on the built-in prototype (used to keep notes honest). */
export function isPrototype(): boolean {
  return current === prototypeSDK;
}
