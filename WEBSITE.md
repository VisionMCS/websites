# Lanterns — Haunted Hall · handoff / 交接

React + Vite + TypeScript port of the single-file WebGL gallery. Behaviour is equivalent to the verified single-file build, including the fix for the white "OPEN THE PRINT" pill lingering on the product page.
这是单文件 WebGL 画廊的 React + Vite + TypeScript 版本；行为与已验证的单文件版等价，并已包含"商品页白色 OPEN THE PRINT 胶囊残留"的修复（胶囊现由 React 状态驱动）。

## Confirmed requirements / 已确认需求

- One immersive first-person 3D ring-corridor passage is the whole experience. 单条沉浸式 3D 弧形画廊即整体体验。
- Each print lit only from a top candle halo; warm cream type on charcoal. 画作仅顶部烛光照明，炭灰底配暖米字。
- Artwork = one original, self-hosted contact sheet in `public/art/` (generated in-house), cropped at runtime. 画作为自托管原创贴图，仅运行时裁切。
- Catalogue, prices, years and copy are the established sample set; keep verbatim. 目录、价格、年份与文案为既有示例，保持原样。

## Prohibited / 禁忌

- No invented clients, businesses, claims, or fake transactions. The bag is non-functional demo state (no backend). 不臆造客户/业务/声明或虚假交易；购物袋为无后端演示状态。

## Known limitations / 已知限制

- three.js, Google Fonts and the sheet load from CDN → needs network. CDN 依赖需联网。
- No server/SSR/API routes (static hosting). 无服务端/SSR/API。

## Unresolved / 待办

- Contact-sheet creator/license to be confirmed and recorded in `ASSET-CREDITS.json` before public release. 公开发布前需在 `ASSET-CREDITS.json` 确认并记录贴图作者/许可证。
