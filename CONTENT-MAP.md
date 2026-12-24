# CONTENT-MAP — page ↔ locale ↔ data ↔ mock 内容映射

Display copy always resolves from the active locale; entity values resolve from
`src/content/data`; enums resolve through locale label maps. 展示文案来自当前语言字典,
实体值来自 data,枚举经字典标签映射渲染。

| Page (registry id) | Route | Component | Title/description key | Data source |
| --- | --- | --- | --- | --- |
| dashboard | `/` | `pages/Dashboard.tsx` | `pages.dashboard.*` | contacts, deals, leads, activities |
| contacts | `/contacts/` | `pages/Contacts.tsx` | `pages.contacts.*` | `data.contacts` |
| contact | `/contacts/{id}/` | `pages/ContactDetails.tsx` | record `name` / `company` | `data.contacts` (collection) |
| leads | `/leads/` | `pages/Leads.tsx` | `pages.leads.*` | `data.leads` |
| deals | `/deals/` | `pages/Deals.tsx` | `pages.deals.*` | `data.deals` |
| pipeline | `/pipeline/` | `pages/Pipeline.tsx` → `crm/PipelineStages` | `pages.pipeline.*` | `data.deals` (grouped by `stage`) |
| activities | `/activities/` | `pages/Activities.tsx` | `pages.activities.*` | `data.activities` |
| reports | `/reports/` | `pages/Reports.tsx` | `pages.reports.*` | deals, leads, activities |
| settings | `/settings/` | `pages/Settings.tsx` | `pages.settings.*` | brand, business, config |

### In-session views (not static routes) 会话内视图（不预渲染）

| View | Trigger | Component | Keys | Data |
| --- | --- | --- | --- | --- |
| Deal detail dialog | "view details" in `/deals/` or `/pipeline/` | `crm/DealDetail` | `pages.deals.detailTitle`, `linkedContact`, `relatedActivities`, `changeStage`, `createdOn` | live `useCrm().deals` + `data.activities` |
| Deal create/edit | `/deals/` toolbar, detail dialog | `crm/DealDialog` | `pages.deals.form*` | `data.contacts`, `data.users` |

Deal detail is deliberately a dialog: 26 deals × 3 locales would add 78 static pages and
break the ≤100-file static hosting limit. Contact detail remains a real pre-rendered
route (`/contacts/{id}/`) because only 20 contacts are exposed as detail pages.
交易详情用弹窗：26 条 × 3 语言会新增 78 个静态页，突破 ≤100 文件上限；联系人详情仍为预渲染路由。

### Replacing demo data with a real source 接入真实数据源

See `src/content/DATA-SOURCE.md` — action → request map, entity → table schema,
loading/empty/error wiring and the no-credentials rule.
见 `src/content/DATA-SOURCE.md`：action→接口映射、实体表结构、状态接入与凭据禁令。

## Enum → label mappings 枚举标签

| Enum (stored in data) | Locale key | Example value |
| --- | --- | --- |
| deal stage | `stageLabels.*` | `won` → "Won" / "已成交" / "성사" |
| lead status | `leadStatusLabels.*` | `qualified` → "Qualified" |
| contact status | `contactStatusLabels.*` | `active` → "Active" |
| activity type | `activityTypeLabels.*` | `call` → "Call" |
| source | `sourceLabels.*` | `referral` → "Referral" |

Navigation labels use `nav.*` keys; shared controls use `ui.*`. 导航用 `nav.*`,通用控件用 `ui.*`。
