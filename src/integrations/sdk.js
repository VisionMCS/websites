/**
 * Backend SDK adapter — a single seam between this static site and a future
 * inquiry / analytics service. Nothing here is wired to a real backend today.
 *
 * 后端 SDK 适配层 —— 静态站与未来询盘 / 分析服务之间的单一接缝。当前未接入任何真实后端。
 *
 * To connect a real service later:
 *   1. Replace the three method bodies below with your provider's calls
 *      (form endpoint, object-storage upload, analytics collector, ...).
 *   2. Set `enabled: true` and fill `endpoint`.
 * No page or component code needs to change — they only consume `getSdk()`.
 * 接入真实服务时只需替换下面三个方法体并打开开关；页面只消费 getSdk()，无需改动。
 */
export const brand = "VANTOR";

// Authoritative single source of truth for the SDK state.
// SDK 状态的唯一权威来源。
export const sdkConfig = Object.freeze({
  enabled: false,
  endpoint: null,
  // The sandboxed runtime has no form / database / storage capability, so this
  // stays false. 运行环境无表单/数据库/存储能力，因此保持 false。
});

// Honest fallback used everywhere until a real backend is connected.
// 在真实后端接入前，所有调用统一返回的诚实结果。
function unconfigured(kind) {
  return {
    ok: false,
    status: "unconfigured",
    mode: "offline",
    kind,
    sent: false,
    persisted: false,
    message:
      "No backend SDK is connected: nothing was transmitted or stored, and no reply is promised.",
  };
}

let instance;

// Module-scoped singleton held in memory only. Values are never persisted: the
// sandboxed runtime has no storage, and nothing is ever sent off the page.
// 仅内存中的模块级单例。绝不持久化（沙箱无存储），也绝不将任何数据传出页面。
export function getSdk() {
  if (instance) return instance;
  const memory = new Map();
  instance = {
    config: sdkConfig,
    async submitInquiry(_payload) {
      // Never transmits, stores, logs or uploads anything.
      return unconfigured("inquiry");
    },
    trackEvent(name, payload) {
      if (!name) return;
      memory.set(name, (memory.get(name) || 0) + 1);
    },
    trackPageView(path) {
      memory.set(`pageview:${path}`, (memory.get(`pageview:${path}`) || 0) + 1);
    },
    getEventCount(name) {
      return memory.get(name) || 0;
    },
    get events() {
      return Object.fromEntries(memory);
    },
  };
  return instance;
}
