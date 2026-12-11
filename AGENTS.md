# Website project / 网站工程

Lanterns — Haunted Hall is an independent static frontend project. Do not import source from neighboring repositories.
Lanterns — Haunted Hall 是独立的静态前端工程，不引用相邻仓库源码。

Read `README.md`, `DESIGN.md` and `template.json` before editing.
修改前阅读 `README.md`、`DESIGN.md` 与 `template.json`。

## Stack and source of truth / 技术栈与事实来源

- Use React, TypeScript (strict) and Vite. Treat `package.json` as the source of truth for commands and versions.
  使用 React、TypeScript（严格模式）与 Vite；命令与版本以 `package.json` 为准。
- Use pnpm and keep its generated `pnpm-lock.yaml`. Never fabricate a lockfile.
  使用 pnpm 并保留生成的 `pnpm-lock.yaml`，不手写 lockfile。

## Layout / 目录约定

- Catalogue, options and sheet-crop math live in `src/data` (JSON data + typed `gallery.ts`).
  目录、选项与贴图裁切数学放在 `src/data`（JSON 数据 + 带类型的 `gallery.ts`）。
- The three.js ring-corridor scene lives in `src/three/engine.ts` as a framework-agnostic class.
  three.js 弧形画廊场景封装在 `src/three/engine.ts`，为框架无关的类。
- React owns the DOM overlay and state in `src/App.tsx` (router shell + persistent `Nav`) and `src/pages` (one route per page: Gallery / Shop / PrintDetail / Cart / Wishlist); raw input wiring lives in `src/hooks/useGallery.ts` and the WebGL engine mounts only on the `/` route.
  React 在 `src/App.tsx`（路由外壳 + 持久导航）与 `src/pages`（每路由一页）管理状态；原始输入在 `src/hooks/useGallery.ts`，WebGL 引擎仅在 `/` 路由挂载。
- Shared pure logic lives in `src/utils` (`crop.ts`).
  纯逻辑共享放 `src/utils`（`crop.ts`）。
- All e-commerce behaviour (catalog, cart, checkout) lives behind the swappable SDK in `src/commerce/`. UI reads buying state only through the `useCommerce()` hook; components must never import a concrete provider (`LocalCommerceProvider` / `ShopifyCommerceProvider`) directly — they go through `createCommerceProvider()`.
  电商能力（目录/购物车/结算）统一封装在 `src/commerce/` 可替换 SDK 后；UI 只通过 `useCommerce()` 读取，组件不得直接引用具体适配器，必须经 `createCommerceProvider()`。
- Design tokens live in `src/styles/tokens.css`; layout and component styles in `src/styles/global.css`.
  设计变量在 `src/styles/tokens.css`，布局与组件样式在 `src/styles/global.css`。

## Assets / 素材

- The artwork is one original, self-hosted contact sheet in `public/art/haunted-hall-sheet.jpg` (generated in-house via the built-in image API from text prompts only — no third-party/copyrighted inputs). WebGL clones the texture with repeat/offset and the DOM crops with background-size/position; it is never hot-linked to an external host. Record provenance in `ASSET-CREDITS.json`.
  画作是一整张共享贴图。永不切片或转存：WebGL 用 repeat/offset 克隆纹理，DOM 用 background 裁切；来源记录在 `ASSET-CREDITS.json`。
- Keep locally shipped static assets (favicon) in `public`. Do not require visitor authorization to load assets.
  随工程发布的静态素材（favicon）放 `public`，不使用需要访客授权才能加载的素材。

## Rules / 约束

- Do not add credentials, `.env` files, invented client claims or simulated successful business operations. Provide a `.env.example` only. The default `local` provider's checkout must stay clearly labelled as a demo order; real orders require the user to configure a live provider (e.g. Shopify) via env vars.
  不添加凭据、`.env`、虚构客户信息或模拟成功的业务操作；只给 `.env.example`。默认 `local` 后端的结算必须明确标注为演示订单；真实下单需用户通过环境变量配置线上后端（如 Shopify）。
- Keep user-specified copy verbatim (nav, hints, product-page option labels, accordion bodies, drawer, list).
  用户指定文案保持原样（导航、提示、商品页选项标签、手风琴正文、抽屉、列表）。
- Respect `prefers-reduced-motion`: no intro, glide or flyer; instant jumps.
  尊重 `prefers-reduced-motion`：无入场、缓动与飞行动画，直接跳转。
- **Box-shadow + overflow ⇒ reserve padding.** A `box-shadow` that spreads outward (e.g. the
  mat/frame `0 0 0 Npx`) or a hover `translateY` draws OUTSIDE the element; any scroll/clip
  ancestor (`overflow:auto/hidden/scroll` — note `overflow-x:auto` also makes `overflow-y:auto`)
  will cut it off unless that ancestor has padding ≥ the outward spread (+ transform offset).
  Applies to `.band-cards` (card frame `7*--w` + hover `-4*--w` ⇒ ≥12px), `.ditems` (drawer thumb
  `5px` ⇒ 8px) and any future scroll row of shadowed tiles. Verify the shadow is fully visible,
  not just that layout looks unshifted.
  **box-shadow 与 overflow 必须配合 padding。** 向外扩散的 `box-shadow`（如画框 `0 0 0 Npx`）或
  hover `translateY` 会画在元素外侧；任何裁剪/滚动祖先（`overflow:auto/hidden/scroll`，且
  `overflow-x:auto` 会让 `overflow-y` 也变 auto）都会把它切掉，除非该祖先预留 ≥ 外扩量（含位移）
  的 padding。适用于 `.band-cards`（画框 `7*--w` + hover `-4*--w` ⇒ ≥12px）、`.ditems`（缩略图 `5px`
  ⇒ 8px）及今后任何带阴影图块的滚动行。务必确认阴影完整可见，而不只是布局没挪位。

## Checks / 检查

- Run `pnpm test`, `pnpm typecheck` and `pnpm build` after changes. Verify interactive changes on desktop and mobile.
  修改后运行 `pnpm test`、`pnpm typecheck` 与 `pnpm build`；交互变更验收桌面与移动端。
- Do not commit `node_modules`, `dist`, environment files or temporary screenshots.
  不提交 `node_modules`、`dist`、环境文件或临时截图。
- Do not commit, push or publish unless the user requests it.
  未经用户要求不提交、不推送、不发布。

## Boundary / 边界

Keep this repository independently installable, buildable and usable. Do not include platform submission, authorization, cloud scheduling or publishing procedures in project code or documentation.
保持本仓库可独立安装、构建与使用；工程代码与文档不包含平台提交、授权、云端调度或发布流程。
