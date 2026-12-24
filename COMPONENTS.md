# COMPONENTS — three-layer inventory & how to extend 组件清单与扩展

## `src/components/ui/` — shadcn primitives (zero business) 原语层

`button`, `badge`, `card`, `input`, `textarea`, `label`, `separator`, `table`,
`dialog`, `select`, `tabs`, `dropdown-menu`. These are vendored source; edit freely.
可自由编辑的内置源码,无任何业务语义。

## `src/components/admin/` — Foundation (language- & business-agnostic) 基座层

Driven purely by props / config, never by CRM knowledge:

- Layout: `AdminLayout`, `Sidebar`, `Header`, `AppToaster`
- Navigation chrome: `Breadcrumbs`, `PageHeader`
- Data: `DataTable` (TanStack), `Pagination`, `SearchInput`, `FilterBar`
- Display: `StatusBadge` (tone + children), `ChartCard`, `EmptyState`, `LoadingState`
- Forms: `FormField`
- Utility: `ClientOnly`, `icons.tsx` (iconKey → Lucide)

## `src/components/crm/` — business components 业务层

`CrmProvider` (session demo reducer), `ContactTable`, `LeadTable`, `DealsTable`,
`DealDialog` (RHF+Zod), `DealDetail` (in-session detail dialog), `PipelineStages`
(stage-grouped tables), `ActivityTimeline`, `ContactDetailPanels`,
`MetricCards`, `Charts.tsx` (Recharts), `statusMap.ts` (enum → tone/label).

- `PipelineStages` replaced the earlier six-column card board: one section per stage
  with count + monetary total, a compact table, an inline stage `Select` and a
  “view details” action. 阶段分组表格取代原窄列卡片看板：每阶段一个区块含笔数与金额合计。
- `DealDetail` is a dialog, not a route — no extra pre-rendered HTML, so the static
  file budget holds. It shows amounts, owner, dates, the linked contact (deep link to
  `/contacts/{id}/`), linked activities, and stage change / edit actions.
  交易详情为弹窗而非路由，不新增静态页；展示金额/负责人/日期、关联联系人、关联活动与改阶段。
- To attach a real database or API, see `src/content/DATA-SOURCE.md`; do not edit pages.
  接真实后端请看 `src/content/DATA-SOURCE.md`，不要改页面组件。

## Theme, scrim & selected state 主题、遮罩与选中态

`ui/dialog.tsx` and `admin/Sidebar.tsx` render their scrims with `bg-overlay`, which maps
to `--color-overlay` in `src/styles/tokens.css`. That token is authored dark in both the
`:root` and `[data-theme="dark"]` blocks — deliberately not `--color-ink`, which inverts
to near-white in dark mode and would lighten the mask. Change the scrim intensity in
`tokens.css` only. 遮罩统一用 `bg-overlay` → `tokens.css` 的 `--color-overlay`，两套主题
下均为深色；不得改用会反转的 `--color-ink`。
`admin/Sidebar.tsx` marks the current page with `aria-current="page"` **and** a visible
treatment built from four tokens: `--color-sidebar-active` (pill fill),
`--color-sidebar-active-ink` (label), `--color-sidebar-indicator` (3px edge bar) and
`--color-sidebar-hover`. The indicator bar exists so selection is not colour-only.
`admin/Header.tsx` renders a `Check` next to the current language instead of relying on
`aria-current` alone. 侧栏选中项由四个令牌驱动，并额外提供左侧指示条，避免仅靠颜色区分；
语言菜单也显式绘制 `Check`，不只依赖 `aria-current`。

**Bridge rule 桥接规则**: a colour used as a Tailwind utility must be listed in
`@theme inline` (`src/styles/globals.css`) as well as defined in `tokens.css`. Tailwind v4
generates nothing for an unbridged name and the class fails silently — that is how the
active menu item lost its background. `tests/theme.test.mjs` guards both the bridge and the
sidebar tokens. 作为工具类使用的颜色必须同时出现在 `tokens.css` 与 `globals.css` 的
`@theme inline` 中，否则 Tailwind v4 不生成规则且不报错（选中态背色因此丢失）；
`tests/theme.test.mjs` 同时守住桥接与侧栏令牌。

## Extending 扩展

- **Table header / row height:** change `--table-header-height` or
  `--table-row-min-height` in `src/styles/tokens.css`; `ui/table.tsx` is the only consumer.
  改表头/行高只改 tokens.css 的两个令牌,消费方唯一在 `ui/table.tsx`。
- **New table column:** add an accessor to the matching `*Table.tsx` columns array.
- **New record:** append an object to `src/content/data/<entity>.json`.
- **New shared widget:** put generic parts in `admin/`, business wiring in `crm/`.
- **New status:** add the enum to `business.json` + a `statusTones` entry + a label
  map to each locale. No page rewrite.
