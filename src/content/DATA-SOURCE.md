# Data source guide / 数据源接入说明

This template ships with **no backend**. It is a static, independently hostable
site: every record is a demonstration dataset and every mutation lives in memory
for the current page session only. This document explains exactly where a real
data source plugs in, so an integrating agent does not have to guess.

本模板**不含后端**：它是可独立托管的静态站点，所有记录都是演示数据集，所有变更只存在于
当前页面的内存会话中。本文说明真实数据源应接入的确切位置，避免集成方靠猜测改动。

## 1. Current architecture / 现有数据链路

```
src/content/data/*.json      language-neutral entity records (source of truth today)
        │  imported by src/content/data/index.ts → sharedData
        ▼
src/content/index.ts         exposes `data` (plus usersById / contactsById lookups)
        ▼
src/components/crm/CrmProvider.tsx   React Context + useReducer, seeded from `data`
        ▼
pages & crm components       read through useCrm(); write through dispatch(action)
```

Two rules keep this replaceable / 两条规则保证此链路可替换:

1. **Entities are language-neutral.** `src/content/data/*.json` holds ids, enums,
   amounts, dates and relations only. All display copy and every enum→label map
   live in `src/content/locales/*.json` (`stageLabels`, `sourceLabels`, …).
   Never move display text into entity records.
   **实体语言中性。** 数据文件只含 id、枚举、金额、日期与关联关系；展示文案与枚举标签映射
   一律在 `locales/*.json`。不要把展示文案写进实体记录。
2. **Pages never read the JSON files directly.** They go through `useCrm()` and the
   action set below, so swapping the transport does not touch a single page.
   **页面不直接读 JSON。** 页面只通过 `useCrm()` 与下方 action 集读写，因此更换数据通道
   不需要改动任何页面组件。

## 2. Entity → table mapping / 实体与表结构映射

| Entity (`types.ts`) | File | Primary key | Relations | Typical table |
| --- | --- | --- | --- | --- |
| `Contact` | `data/contacts.json` | `id` | `owner` → `User.id`, `contactId` in activities | `contacts` |
| `Lead` | `data/leads.json` | `id` | `owner` → `User.id` | `leads` |
| `Deal` | `data/deals.json` | `id` | `contactId` → `Contact.id`, `owner` → `User.id` | `deals` |
| `Activity` | `data/activities.json` | `id` | `contactId` → `Contact.id`, `dealId` → `Deal.id \| null` | `activities` |
| `User` | `data/users.json` | `id` | referenced as `owner` everywhere | `users` |

Enum domains live in `src/content/business.json` (`stages`, `leadStatuses`,
`activityTypes`, `sources`) and are the values a column or check constraint should
mirror. Keep ids stable across languages — they are foreign keys, not copy.
枚举取值域定义在 `business.json`，数据库约束应与之对齐。id 跨语言保持稳定，它们是外键而非文案。

## 3. Write operations / 写操作映射

`CrmProvider`'s reducer is the single write seam. Each action maps to one backend
call; replace the reducer body (or wrap `dispatch`) rather than editing pages.
`CrmProvider` 的 reducer 是唯一写入接缝。每个 action 对应一次后端调用；应替换 reducer
分支或包装 `dispatch`，而不是改页面。

| Action | Current effect | Replace with |
| --- | --- | --- |
| `upsert-deal` | insert/replace in `deals` | `POST /api/deals` / `PUT /api/deals/:id` or `INSERT … ON CONFLICT` |
| `delete-deal` | filter out of `deals` | `DELETE /api/deals/:id` |
| `move-deal` | patch `stage` | `PATCH /api/deals/:id {stage}` |
| `set-contact-status` | patch `status` | `PATCH /api/contacts/:id {status}` |
| `add-contact` | prepend to `contacts` | `POST /api/contacts` |
| `toggle-activity` | flip `done` | `PATCH /api/activities/:id {done}` |

`notify()` currently shows a "demo only, not persisted" toast. When a real write
succeeds, notify with the server result instead; on failure, surface the error and
roll back the optimistic row. **Do not claim success while nothing was sent.**
`notify()` 现提示“仅演示、未落库”。接入真实写入后应改为反馈服务端结果，失败时回滚乐观更新；
**未真正发送成功前不得提示成功。**

## 4. Read integration patterns / 读取接入方式

Choose one; do not mix transports inside a component. 任选一种，勿在组件内混用通道。

**A. Fetch at mount (REST/GraphQL).** Keep static generation. Render the seeded
dataset during SSR, then rehydrate from the API in `CrmProvider`:

```tsx
// src/components/crm/CrmProvider.tsx — sketch only, not enabled in this template
const [rows, setRows] = React.useState(seed.deals);        // static HTML stays complete
const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading");
React.useEffect(() => {
  let alive = true;
  fetch("/api/deals")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((json) => alive && (setRows(json.deals), setStatus("ready")))
    .catch(() => alive && setStatus("error"));
  return () => { alive = false; };
}, []);
```

The template already provides the three states you must wire: `LoadingState`,
`EmptyState` and an error branch. Enum values from the API must pass the domains in
`business.json`; unknown values should fall back to the raw token (as `statusMap.ts`
already does) instead of crashing the table.
模板已提供 `LoadingState`、`EmptyState` 与错误分支三种状态，接入时都要接上；接口返回的枚举
必须落在 `business.json` 的取值域内，未知值按 `statusMap.ts` 现有做法回退为原始 token。

**B. Typed data adapter module.** Put transport behind one module, e.g.
`src/content/data/adapter.ts`, exporting `listEntities()` / `mutate(action)`. The
demo JSON repository and a live client both implement it, so switching is a
one-file change and the diff never reaches `pages/`.
**类型化适配器层。** 把通道收敛到 `src/content/data/adapter.ts`，导出 `listEntities()` /
`mutate(action)`；演示 JSON 仓库与真实客户端各自实现，切换只改一个文件，不改页面。

**C. Build-time content.** For content-managed datasets, generate
`src/content/data/*.json` from your database or CMS at build time and keep the
runtime static. This needs no code change and preserves offline hosting.
**构建期数据。** 若数据由内容系统管理，可在构建期从数据库/CMS 导出为
`src/content/data/*.json`，运行时仍是纯静态，无需改代码。

## 5. Constraints and honesty rules / 约束与诚实边界

- **No credentials in the frontend.** Never commit API keys, tokens or connection
  strings; no `.env` values are read by this template. Use a same-origin proxy or
  a public read endpoint that requires no secret.
  **前端不得存放凭据。** 不要写入 API Key、Token 或连接串；本模板不读取任何 `.env`。
- **Hosting is static.** There is no server runtime, SSR or SPA fallback: deep links
  must stay pre-rendered pages. If a detail route must exist for every record,
  either pre-render it (watch the ≤100 file budget) or keep it in-session like the
  deal detail dialog does. 托管是纯静态，无服务端运行时与 SPA 回退：深链必须预渲染。
- **Auth is out of scope.** This template has no login. Do not fake an authenticated
  state; add identity only with a real provider and real session handling.
- **Declare the integration status.** Until a backend is connected, the demo notice
  (`business.json → demoNotice`, `site.ui.unsavedNotice`, `DATA-SOURCE.md`) must stay
  visible. An adapter file alone does not mean integration is complete.
  **标明接入状态。** 未接后端前，演示提示须保留；仅有适配器文件不代表已完成接入。

## 6. Extension checklist / 接入自检清单

1. Add the transport in one module (§4 B) and keep `sharedData` as the fallback.
2. Map each reducer action to a request (§3) and handle failure + rollback.
3. Wire loading / empty / error states (§4 A).
4. Validate enums against `business.json`; keep ids language-neutral.
5. Re-run `pnpm test`, `pnpm typecheck`, `pnpm build`.
6. Update `README.md`, `CONTENT-MAP.md`, `COMPONENTS.md` and this file to match code.
