# Lanterns — Haunted Hall

A dark, smoky-charcoal first-person **3D curved gallery** built with **three.js (real WebGL ring corridor)**. Each art print glows from a top-only candle-light halo; warm cream type. Scroll, drag or use arrow keys to walk the passage; click a print to focus, then open its product page, add to the bag, or browse the flat LIST.

一个暗色烟雾质感的**第一人称 3D 弧形画廊**，由 **three.js（真实 WebGL 环形回廊）** 构建。每张画作仅被顶部烛光光晕照亮，配暖米色字体。滚动 / 拖拽 / 方向键走动；点击画作聚焦，再打开商品页、加入购物袋，或切换到 LIST 平铺视图。

## Stack / 技术栈

- React 19 + TypeScript (strict) + Vite; `three` for WebGL.
  React 19 + TypeScript（严格）+ Vite；WebGL 用 `three`。
- Static single-page output in `dist/` (client-rendered; no server, no SSR runtime).
  产物为 `dist/` 下的静态单页（客户端渲染；无服务端、无 SSR 运行时）。

## Commands / 命令

```bash
pnpm install      # or: npm install
pnpm dev          # local dev server / 本地开发
pnpm build        # typecheck + vite build + tests → dist/ / 构建并测试
pnpm preview      # preview the built dist/ / 预览构建产物
pnpm typecheck    # tsc --noEmit
pnpm test         # node --test (non-interactive) / 非交互测试
```

Node >= 18 is required (Node 20/22 recommended). No specific package manager is pinned — use `pnpm install` or `npm install`.

## Structure / 结构

```
index.html                     # Vite entry, mounts src/main.tsx
package.json  tsconfig.json  vite.config.ts
src/
  main.tsx  App.tsx             # mount + orchestration (DOM state, engine commands)
  data/  catalog.json gallery.ts  # catalogue, options, sheet-crop + geometry (typed)
  three/ engine.ts              # framework-agnostic WebGL engine (scene, pose, pick, glide, intro)
  hooks/ useGallery.ts          # mount engine + wire pointer/wheel/key/resize
  utils/ crop.ts                # sheet crop helper
  commerce/                     # ★ swappable e-commerce SDK layer
    types.ts provider.ts         #   domain model + backend contract
    config.ts client.ts index.ts #   env config, provider factory, public entry
    react.tsx                    #   CommerceProvider + useCommerce() hook (cart/checkout)
    providers/local.ts           #   built-in catalog demo (default)
    providers/shopify.ts         #   Shopify Storefront API adapter (opt-in)
  components/ Nav Gui GalleryCanvas ProductPage PrintTile
  pages/  GalleryPage ShopPage PrintDetailPage CartPage WishlistPage  # one route per page
  styles/ tokens.css global.css
public/favicon.svg  .env.example
tests/ catalog.test.mjs structure.test.mjs commerce.test.mjs
```

## Multi-page routing / 多页面路由

Split into real pages, each with its own URL, browser back/forward and shareable
link (`react-router`, **HashRouter** so deep links survive a static host with no
server rewrite): `/` gallery · `/shop` list (+`?q=`) · `/print/:id` detail ·
`/cart` bag+checkout · `/wishlist` saved. The persistent top nav lives in
`App.tsx`, shared by every page; the WebGL engine mounts only on `/`.
按页面拆分，各有独立 URL、可前进后退、可分享（react-router + HashRouter，静态托管刷新不 404）。

## Commerce SDK / 电商 SDK

All buying logic — catalog, cart and checkout — lives behind one swappable
layer in `src/commerce/`. UI components talk only to `useCommerce()`, never to a
concrete backend, so replacing the store is a config change.
所有下单逻辑（目录 / 购物车 / 结算）都封装在 `src/commerce/` 可替换层之后；组件只调用 `useCommerce()`，更换后端无需改 UI。

- **Default = `local`**: runs entirely from `src/data/catalog.json`, cart in memory,
  checkout returns a demo order. Zero setup.
- **Shopify**: implement/enable via environment only:

```bash
# .env  (never commit real tokens; use the Storefront *public* token)
VITE_COMMERCE_PROVIDER=shopify
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_TOKEN=<public-storefront-token>
VITE_SHOPIFY_API_VERSION=2024-10
```

The adapter (`src/commerce/providers/shopify.ts`) maps the Storefront GraphQL
cart + checkout onto the same contract. To add another backend (commercetools,
a bespoke REST API, …), implement `CommerceProvider` and return it from
`createCommerceProvider()` — nothing in the UI changes.
适配层把店面 GraphQL 购物车/结算映射到同一契约；新增后端只需实现 `CommerceProvider` 并在工厂里返回。

## Interactions / 交互

- Walk: wheel / drag / ← → ↑ ↓. Click a print → focus glide. Click the focused print (or its "OPEN THE PRINT" pill) → product page with a flyer transition. Bag drawer, LIST grid, ESC to step back.
  走动：滚轮 / 拖拽 / 方向键。点击画作 → 聚焦缓动；点击已聚焦画作（或其"OPEN THE PRINT"胶囊）→ 商品页并播放飞行动画。购物袋抽屉、LIST 平铺、ESC 后退。

## Limitations / 限制

- three.js, Google Fonts and the artwork contact sheet load from a CDN at runtime, so the page needs network access.
  three.js、字体与画作贴图运行时来自 CDN，需联网。
- The bag is managed by the commerce SDK. On the default `local` provider it is
  in-memory only and checkout is a demo order (nothing is sent or persisted).
  A live Shopify Storefront cart/checkout activates purely via the env vars above.
  购物袋由电商 SDK 管理；默认 `local` 后端仅在内存中、结算为演示订单（不发送、不持久化）；按上方环境变量即可切换为真实 Shopify 购物车/结算。

See `AGENTS.md` for authoring rules and `DESIGN.md` for the visual system.
编写约束见 `AGENTS.md`，视觉规范见 `DESIGN.md`。
