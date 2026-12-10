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
  utils/ crop.ts bag.ts         # sheet crop; pure cart merge
  components/ Nav Gui GalleryCanvas ProductPage BagDrawer ListView PrintTile
  styles/ tokens.css global.css
public/favicon.svg
tests/ catalog.test.mjs structure.test.mjs
```

## Interactions / 交互

- Walk: wheel / drag / ← → ↑ ↓. Click a print → focus glide. Click the focused print (or its "OPEN THE PRINT" pill) → product page with a flyer transition. Bag drawer, LIST grid, ESC to step back.
  走动：滚轮 / 拖拽 / 方向键。点击画作 → 聚焦缓动；点击已聚焦画作（或其"OPEN THE PRINT"胶囊）→ 商品页并播放飞行动画。购物袋抽屉、LIST 平铺、ESC 后退。

## Limitations / 限制

- three.js, Google Fonts and the artwork contact sheet load from a CDN at runtime, so the page needs network access.
  three.js、字体与画作贴图运行时来自 CDN，需联网。
- The bag is in-memory only; nothing is sent or persisted (no backend in this project type).
  购物袋仅在内存中，不发送、不持久化（此工程类型无后端）。

See `AGENTS.md` for authoring rules and `DESIGN.md` for the visual system.
编写约束见 `AGENTS.md`，视觉规范见 `DESIGN.md`。
