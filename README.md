# Northwind CRM — Admin Foundation Template

A trilingual **CRM admin console** template built on a reusable **Admin Foundation**.
It ships as a fully static, independently hostable site produced with **SSG (static
site generation)** — React is used only to add interactivity, never for routing.

一个可独立托管的三语 **CRM 管理控制台**模板,构建在可复用的**管理后台基座**之上,
通过 **SSG(静态生成)**产出纯静态站点 —— React 仅负责交互,不参与路由。

## Stack

- React 19.2 · TypeScript · Vite 8 · pnpm@11.2.2
- Tailwind CSS v4 (bridged to hand-authored design tokens) + shadcn/ui + Radix UI
- TanStack Table · Recharts · React Hook Form + Zod · lucide-react
- No router library — every page is a real pre-rendered HTML file.

## Getting started 快速开始

```bash
pnpm install            # or: pnpm install --frozen-lockfile
pnpm dev                # local dev server (127.0.0.1)
pnpm build              # typecheck + client build + SSG + page generation + tests
pnpm test               # content / data / logic / template unit tests (node --test)
pnpm typecheck          # tsc --noEmit
pnpm format:check       # prettier
```

`pnpm build` runs `tsc --noEmit && vite build && vite build --ssr src/render.tsx
--outDir .ssg && node scripts/generate.mjs && pnpm test:pages`. The generated
`dist/` contains one `index.html` per page **per language**, addressable by deep
link and refreshable without any SPA fallback.

## Editing map — single entry points 修改入口一览

| What you want to change 想改什么 | Where 位置 |
| --- | --- |
| Brand name, logo, copyright 品牌/Logo/版权 | `src/content/brand.json` + `public/` + `ASSET-CREDITS.json` |
| Colours, radius, typography (theme) 主题/主色/字号 | `src/styles/tokens.css` (single authored source) |
| Enabled languages, default locale 语言/默认语言 | `src/content/config.json` (the default locale owns the empty prefix; swap `prefix` values when you change it) |
| Any UI text, enum labels, page copy 界面文案/枚举标签 | `src/content/locales/{en-US,zh-CN,ko-KR}.json` |
| Sidebar / navigation tree 导航增删 | `src/content/navigation.json` |
| Page size, currency, status→tone, enums 分页/币种/状态色 | `src/content/business.json` |
| Mock records (contacts/leads/deals/activities) 演示数据 | `src/content/data/*.json` |
| Connect a real database / API 接入真实后端或数据库 | `src/content/DATA-SOURCE.md` (action→request, entity→table map) |
| Pages & routes (add/remove a page) 页面/路由 | `src/pages/registry.json` + `src/pages/*.tsx` + `src/pages/components.ts` |

You can switch the default language, change the brand, recolour the whole app,
add a navigation item, add a table column or add a mock record **without rewriting
any page component** — see `AGENTS.md` and `COMPONENTS.md`.

## Component layers 组件分层

- `src/components/ui/` — vendored shadcn primitives, zero business meaning.
- `src/components/admin/` — language-agnostic, business-agnostic Foundation pieces
  (layout, table, filter, status badge, chart card, toaster…).
- `src/components/crm/` — CRM business components (tables, pipeline stage groups,
  deal create/edit dialog, deal detail dialog, detail panels, charts). Business logic
  never leaks into the lower layers.

## Important limitations 重要边界

- **No backend.** Contacts/leads/deals/activities live in `src/content/data` and
  are held in a **session-scoped demo adapter** (React Context + reducer). Creating
  or editing a deal, toggling an activity, or changing status updates the in-memory
  view only; **a refresh resets everything**. Nothing is sent, saved or persisted,
  and the UI never claims a successful submission.
- 本页面无后端。CRUD 为会话内演示适配器,刷新即重置;绝不伪造提交成功或持久化。
- **Backend plug-in point 后端接入位置**: `src/content/DATA-SOURCE.md` maps every
  reducer action to a request and lists the entity→table schema plus the required
  loading / empty / error states. 该文档给出 action→接口映射、实体表结构与必备状态。
- **Deal details stay in-session 交易详情不落静态路由**: the deals and pipeline tables
  open a deal detail **dialog** instead of a pre-rendered `/deals/{id}/` route, because
  26 deals × 3 languages would exceed the static file budget; contacts keep a real
  pre-rendered detail route (`/contacts/{id}/`). 交易详情用弹窗以符合静态文件数上限。
- All data is fictional demonstration content for a sample "Northwind CRM".
