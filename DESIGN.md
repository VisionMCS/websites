# DESIGN — visual system 视觉规范

A light, dense admin system with a single indigo accent and a persistent dark
sidebar. 采用浅色高信息密度的后台体系,单一靛蓝强调色,搭配深色常驻侧栏。

## Tokens (author in `src/styles/tokens.css` only) 令牌只在 tokens.css 手写

- Colour: `--color-brand` (primary), neutral ink/scale, and status tones
  (success / warning / danger / info) plus soft backgrounds for badges.
- Typography: one sans stack with CJK + Korean fallbacks; a mono stack for numbers.
- Shape & depth: three radii (`--radius-sm/md/lg`), two shadows (`--shadow-card`,
  `--shadow-pop`).
- Scrim: `--color-overlay` is the only colour behind floating surfaces (dialog,
  mobile drawer). It is authored as a dark `rgba()` in **both** theme blocks and must
  never reuse `--color-ink`, because ink flips to a near-white value in dark mode and
  would turn the mask into a light wash. 遮罩只用 `--color-overlay`，明暗两套主题均取
  深色值；绝不得复用 `--color-ink`（暗色下 ink 会翻成近白，遮罩会发白）。
- Layout: `--sidebar-width` (260px), `--header-height` (64px), and table rhythm
  `--table-header-height` (48px) / `--table-row-min-height` (44px). 表格节奏同样令牌化。
- Navigation state: the selected sidebar item is `--color-sidebar-active` (fill) +
  `--color-sidebar-active-ink` (label) + `--color-sidebar-indicator` (3px edge bar);
  hover is `--color-sidebar-hover`. The sidebar stays dark in both themes, so these
  four do **not** flip, and no nav state may hardcode `text-white` / `bg-white/5`.
  选中态由四个侧栏令牌驱动(底色/文字/指示条/悬停);侧栏恒为深色,故不随主题翻转,
  导航状态禁止直书 `text-white`、`bg-white/5`。

**Pitfall 陷阱**: declaring a variable in `tokens.css` is not enough. Tailwind v4 only
generates utilities for names also listed in `@theme inline`, so an unmapped token
silently produces a class that matches nothing (this is how the active menu item lost
its background). `tests/theme.test.mjs` fails the build when a tokens.css colour is
used as a utility without being bridged. 仅在 tokens.css 声明变量不够:Tailwind v4 只会为
`@theme inline` 中列出的名称生成工具类,未桥接的令牌会静默生成空规则(选中态背景就是这样丢失的)。
`tests/theme.test.mjs` 会在“使用了未桥接的颜色令牌”时直接失败。

Tailwind exposes these as semantic classes (`bg-brand`, `text-muted`, `border-line`)
through `@theme inline`. The dark `[data-theme="dark"]` block overrides the neutral
values only, so one file drives both themes. Tailwind 经 `@theme inline` 消费令牌;
`[data-theme="dark"]` 只覆盖中性变量,单文件驱动明暗两套主题。

## Density & status 密度与状态

- Tables use compact rows, tabular numerals for money, and StatusBadge pills whose
  tone comes from `business.json` `statusTones` (`"<kind>:<value>"` → tone).
- Header height is an authored **minimum**: a `<th>` treats `height` as a floor, so the
  header can never collapse, and every list must reach it through `ui/table.tsx`'s
  `TableHead`. Never size a header with `h-full`/percentage heights — a table cell resolves
  them unreliably and the row shrinks to text height (this is how the headers lost their
  height here). 表头高度是"最低值":`<th>` 把 height 当最小值,因此不会塌缩;所有列表必须
  经 `TableHead` 原语取用。禁止用 `h-full`/百分比高度设定表头——表格单元内百分比高度解析
  不可靠,行会缩到文字高度(本次缺陷正是这样产生的)。
- Charts share a 7-colour series palette and currency-aware axis formatting.

## Responsive 响应式

- Sidebar collapses to an off-canvas drawer below `lg`; tables scroll horizontally;
  metric/report grids step 4 → 2 → 1 columns. Verified at 390px width.
- Both scrims (dialog overlay, drawer backdrop) use `bg-overlay`, and the sidebar
  selected/hover states use their four tokens, guarded by `tests/theme.test.mjs`.
  两处遮罩统一 `bg-overlay`，导航选中/悬停态统一走侧栏令牌，均由 `tests/theme.test.mjs` 锁定。
