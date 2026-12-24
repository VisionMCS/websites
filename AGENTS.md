# AGENTS — authoring constraints 编写约束

Follow these rules when modifying this template. 修改本模板时请遵循以下约束。

## Keep the contracts intact 保持契约

1. **Routing is SSG, not a SPA.** Add pages through `src/pages/registry.json`
   (+ `definitions.js` + `components.ts`). Never introduce a router library or
   history-mode navigation; every page must be a standalone `index.html` reachable
   by deep link and refresh. 路由为 SSG,禁止引入 Router 库或 history 模式。
2. **Design tokens are the single source of truth.** `src/styles/tokens.css` holds
   every hand-authored variable; Tailwind only *consumes* them via `@theme inline`
   in `src/styles/globals.css`. Never hard-code a colour/radius as the only place a
   decision lives. 设计令牌为唯一手写源,Tailwind 只通过 @theme inline 消费。
   A colour used as a utility must exist in **both** files: Tailwind v4 emits nothing for
   an unbridged name and the class fails silently. 作为工具类使用的颜色必须同时存在于两个文件:
   未桥接的令牌 Tailwind v4 不生成规则且不报错。Guarded by `tests/theme.test.mjs`。
3. **Data is language-neutral.** Entity records live in `src/content/data/*.json`
   with stable ids and enums. Display copy and enum→label mappings live in
   `src/content/locales/*.json`. Render `record.stage → site.stageLabels[record.stage]`;
   never bake UI text into data or into a page component. 数据语言中性,展示文案在 locales。
4. **Layer separation.** `ui/` = primitives (no business). `admin/` = Foundation
   (no language, no CRM knowledge — driven by props/config). `crm/` = business.
   Do not push business logic down into `admin/` or `ui/`. 分层不得倒挂。
5. **One write seam.** All mutations go through `CrmProvider` actions, and pages never
   import `src/content/data/*.json` directly. To connect a real database or API, follow
   `src/content/DATA-SOURCE.md` (action → request map, entity → table schema, required
   loading/empty/error states) instead of editing pages, and never put credentials in
   frontend files. 写入只走 CrmProvider action;接真实数据源按 `src/content/DATA-SOURCE.md`,
   不改页面,不在前端存放凭据。

## Editing recipes 常见改动

- **Switch default language / single language:** edit `src/content/config.json`
  (`defaultLocale`, `locales`). Delete a `locales/*.json` to disable a language —
  no page component changes are required. 改语言只改配置与字典。
  **Prefix invariant 前缀不变式:** only the default locale is served without a path
  prefix. When you change `defaultLocale`, **swap the prefixes**: the new default gets
  `""` and the demoted locale gets a real segment (for example `en`).
  切换默认语言时必须交换 `prefix`：新默认语言置为 `""`，被降级的语言需分配真实路径段。
- **Rebrand:** edit `src/content/brand.json`, drop new files in `public/`, and update
  `ASSET-CREDITS.json`. 换品牌走配置 + 素材 + 溯源。
- **Recolour:** edit existing values in `src/styles/tokens.css` only. 换主色只改 tokens.css。
  **Adding** a new colour also requires one line in `@theme inline` (`globals.css`),
  otherwise nothing renders. 新增颜色需在 `@theme inline` 同步补一行,否则完全不生效。
- **Restyle the selected nav item:** edit `--color-sidebar-active` /
  `--color-sidebar-active-ink` / `--color-sidebar-indicator` / `--color-sidebar-hover`.
  Selection is derived from `data-page`, so no per-page markup is needed.
  改选中样式只动四个侧栏令牌;选中判定来自 `data-page`,无需逐页写死。
- **Add a navigation item:** edit `src/content/navigation.json` (+ a `labelKey` in each
  locale + a registry entry if it is a new page). 加导航:改 navigation + 字典 (+ 页面)。
- **Add a table column:** append a `columnHelper` accessor in the relevant
  `src/components/crm/*Table.tsx`. 加列:在业务表格追加 accessor。
- **Adjust table density:** edit `--table-header-height` / `--table-row-min-height` in
  `src/styles/tokens.css`. Render headers through `TableHead` — a bare `<th>` loses the
  authored height, and `h-full` inside a table cell collapses it. 调表格密度只改两个令牌;
  表头必须用 `TableHead` 原语(裸 `<th>` 会丢掉高度,表格单元内 `h-full` 会塌缩)。
  Guarded by `tests/table.test.mjs`. 由该测试守护。
- **Add a mock record:** append an object to the matching `src/content/data/*.json`.
  加记录:向 data 追加对象。
  **Static budget 静态文件预算:** only `data.contacts` is expanded into pre-rendered
  detail pages, so each new contact adds one page per enabled language. Keep the total
  output within the host limit (≤ 100 files) or add the record to a list-only entity
  (`deals`, `leads`, `activities`). 只有联系人会预渲染详情页，新增联系人在每种语言下多一个
  静态页；需保持在 ≤100 文件上限内，否则请改加到仅列表实体。

## Do not 不要

- Do not add `.env`, credentials, upload/scheduling/deploy logic, or backend calls.
- Do not fabricate a success message, a persisted record, or a real order/payment.
- Do not ship dead buttons, links without targets, or wrong anchors.
- Do not install dependencies or run the production build in a non-cloud sandbox.

## Verification 校验

`pnpm build` (cloud) runs typecheck, both Vite builds, page generation and
`pnpm test:pages`. `pnpm test` runs `node --test` unit suites. `pnpm test:edits`
runs `scripts/check-edits.mjs`, which applies the six customization scenarios in an
isolated copy and rebuilds. 云构建跑类型/构建/生成/页面检查;test:edits 在隔离副本验证六类改动。
