# LUMIÈRE — DTC Beauty Lookbook

基于 `templates/brand` 模板改造的原创美妆 DTC 妆容手册（Lookbook）模板。
An original DTC beauty lookbook template adapted from the `templates/brand` baseline.

## 参考与定位 / Reference & positioning
- 设计参考（仅研究体验，未复制源码/素材）：https://kyliecosmetics.com/en-cn/pages/kylies-looks
- 实测还原的体验要点：长滚动 Look 卡片集合、桌面端 2 列竖幅人像大片、`<主题名> LOOK` + `Shop Now` 转化入口、黑白高级审美 + 玫瑰裸粉强调色、图片 hover 缩放。
- 品牌 LUMIÈRE 为虚构演示标识，不代表任何真实品牌背书；不使用 Kylie 的名称/商标/字体/照片。

## 已实现 / Implemented
- 页面：首页（Hero + 宣言 + 妆容精选 + 品牌故事）、Lookbook 集合页（2 列网格 + 分类筛选）、Look 详情页（大图 + 介绍 + 使用步骤 + 关联产品）、品牌故事页、FAQ、联系入口。
- 数据驱动：妆容在 `collections.items`，商品在独立 `products` 表；Look 通过 `productIds` 引用商品（关联产品不写死在卡片，新增妆容/商品只改数据）。
- 组件化：`ProductCard`、复用的 `Collections` 卡片网格、`RevealOnScroll` 暂未引入（见下）。
- 设计令牌：`src/styles/tokens.css` 黑白 + 玫瑰裸粉；响应式 Desktop 1440 / Tablet 768 / Mobile 390。
- 三语：en-US / zh-CN / ko-KR，文案原创。
- 无障碍：所有妆容图提供有意义 alt（修正参考站 alt 全空的缺陷）。

## 素材 / Assets
- 人像/故事图来自 Unsplash（Unsplash License），来源照片页记录于 `ASSET-CREDITS.json`。
- 沙箱无法在合规手段下提取 Unsplash 作者姓名（数据端点返回登录/防护页，已停止探测）；作者字段诚实标注为「见照片页」，未伪造。商用前请逐张打开照片页补全署名。
- 产品图为真实化妆品产品照，来自 Pexels（Pexels License，免费商用且不强制署名），来源照片页记录于 `ASSET-CREDITS.json`（其中 4 张已确认作者）。
- 首页人气单品（Fan-Faves）为真实妆容视频，来自 Coverr（Coverr License，免费商用）；为不占用构建产物文件数（上限 100），视频以 Coverr CDN 远程直链引用（不打包进 build），poster 复用已署名的 look 图。源页与 mp4 直链记录于 `ASSET-CREDITS.json`（`remote:` 条目）。

## 未实现 / 范围外 / Out of scope
- 独立商品列表页 PLP（`/shop/`，分类筛选）与商品详情页 PDP（`/products/{id}/`）：已实现；look↔产品双向数据关系已打通。
- 首页 IG 瓦片流可购物：点击弹 lightbox，图上产品标注点为精致小圆点（悬停出产品名气泡，非数字），右侧推荐单品可加购物袋原型并链接 PDP。
- Fan-Faves 真实视频：**仅鼠标悬停/键盘获焦时播放对应单张**（静音循环，`preload="none"` 不预拉流），移开即暂停并回到封面；**取消进入视口自动播放，多张不再同时起播**；点击进入全屏层级播放器（带声音与控件、切换、Shop this look）。触屏无 hover，直接点击进全屏播放器即可。
- 购物车/结算/表单/后端：模板无运行期后端，Add to bag 与层级播放器均为不可用原型（仅本地演示，不伪造下单成功）；GSAP/ScrollTrigger 入场动效、视差滚动为后续增强项。

## 命令 / Commands
见 package.json：`pnpm test` / `pnpm typecheck` / `pnpm build`（云构建执行）。

## Shopping bag & checkout (front-end prototype / 购物袋与结账·前端原型)
- Header 购物袋入口带数量角标，全站共享，localStorage `lumiere.bag` 持久化并跨静态页同步。
- 商品详情页与 IG 可购物 lightbox 的加购都会写入购物袋并自动展开右侧抽屉。
- 抽屉支持增减数量、移除单品、小计与"去结账"。
- `/checkout/` 汇总明细、配送（免费）与合计；"提交订单"仅为原型，不会产生真实订单。
- 金额由本地化价格串（如 ¥180 / ₩36,000）在运行时解析数字与货币符号求和，纯展示。

### 平台预览限制 / Preview environment note
- 托管预览页运行在 CSP sandbox 中，`localStorage` 被平台设计禁用；购物袋在预览内自动降级为内存模式（同页交互全部可用，整页跳转后清空）。
- Fork 后部署到正常环境（GitHub Pages / 任意静态托管）时，`localStorage` 可用，购物袋跨页持久并同步角标。

## Phase 2 — site infrastructure (二期基建)
- **购物袋移动端溢出修复**：`body { overflow-x: clip }`（保留 sticky），遮罩 `overflow: hidden` 裁掉离屏抽屉，抽屉宽度 `min(380px, 90vw)`。修复 375px 视口下遮罩被撑到 378×673 的问题。
- **自定义 404**：`NotFoundPage` + registry `notfound` 路由生成各语言 `/404/`，并在构建时派生根级 `404.html`（GitHub Pages 约定）；`App` 对未知页面回退到 404，不再抛错。
- **页脚信息架构**：四栏（品牌 / Shop / Discover / Support），链接仅指向已存在的路由与首页锚点（collections/approach/contact/faq 等），保证静态可解析。
- **每页独立 SEO meta**：`renderHtml` 注入 `og:title/description/type/locale`、`twitter:card`；在 `config.json` 的 `siteUrl` 填写域名后，自动追加每页绝对 `canonical` 与 `og:url`（留空则不输出，避免臆造域名）。

## 404 行为说明 / 404 behaviour
- 构建会生成各语言 `/404/` 页面，并派生根级 `404.html`（GitHub Pages 等静态托管的 404 约定）。线上访问任意错误路径都会显示它，资源路径正确、样式完整。
- `vite.config.ts` 设 `appType: "mpa"`：本地 `vite preview` 不再把未知路径 SPA 回退成首页（旧行为会因相对资源在子路径失效而出现"无样式裸页"）。
- 本地想预览自定义 404 页：直接访问 `/404/`（或 `/404.html`），不要用随机错误路径。

### 本地预览 404 跳转 / Local preview 404 redirect
- 线上静态托管（GitHub Pages）对任意错误路径自动返回根 `404.html`。
- 本地 `vite preview` 无此机制，故 `vite.config.ts` 内置 `preview-not-found` 中间件：把未命中静态文件的 GET 页面路径按语言重定向到对应 404 页（`/zh/xxx`→`/zh/404/`、`/ko/xxx`→`/ko/404/`、其余→`/404.html`）。真实页面与带扩展名资源不受影响。

## Phase 3 — Commerce SDK adapter (电商能力适配层)
后端接入点统一收敛到 **`src/services/sdk.ts`**：UI 组件只依赖 `CommerceSDK` 接口类型，不再直接调用 `cart.ts` 的加购或"伪造成功"。

- **接口 / Interface**：`addToBag(item, qty?)`、`placeOrder(payload)`、`subscribe(email)`、`sendContact(payload)`。后三者返回 `{ ok, prototype?, orderId?, error? }`，UI 按结果渲染"提交中 / 原型提示 / 成功(订单号) / 失败"四态。
- **默认实现 `prototypeSDK`**：加购委托 `cart.ts` 本地持久化（行为不变）；下单 / 订阅 / 联系**不发起任何网络请求**，只返回 `prototype:true`，界面继续显示诚实的原型提示——满足平台"原型不得伪造发送/下单"的约束。
- **注入后端 SDK / Wire a real backend**（二选一，均无需改动 UI）：
  1. 在应用水合前调用 `configureCommerceSDK({ placeOrder, subscribe, sendContact, addToBag })` 传入真实实现（可在 `main.tsx` 引入后端 SDK 包处完成）。
  2. 后端脚本在全局挂 `globalThis.__LUMIERE_SDK__`（部分实现即可，缺省项回落到原型），`getSDK()` 会在首次访问时自动接管。
- **调用点已迁移 / Routed through the seam**：`ProductPage` 加购、IG 可购物 `SocialLightbox` 加购 → `getSDK().addToBag`；`/checkout/` 提交订单 → `getSDK().placeOrder`（含 disabled/提交中态与成功订单号、失败文案）；`Newsletter` 订阅 → `getSDK().subscribe`（成功/失败状态替代原来的 `preventDefault` 静默）。
- **联系 / Contact**：现为可真实使用的 `mailto:`，保留不改；`CommerceSDK.sendContact` 已预留，后端提供表单接口时直接接管。
- **虚拟试妆 / Virtual try-on**：`TryOn` 为静态展示区，无副作用动作，暂不接入 SDK；后续如接 AR/试妆服务，可仿照本层再加 `tryOn()` 方法。
- **三语新增文案键**：`ui.checkoutSubmitting / checkoutConfirmed / checkoutFailed / newsletterSubmitting / newsletterSubscribed / newsletterFailed`（三语 shape 已校验一致，`checkoutConfirmed` 含 `{orderId}` 占位符）。
