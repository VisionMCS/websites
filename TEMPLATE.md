# TEMPLATE — identity & capabilities 模板身份

- **Category:** admin · **Stack:** react-vite · **Rendering:** static-generation
- **Required runtime capabilities:** none (`[]`) — no form/database/storage APIs.
- **Languages:** `en-US` (default, no prefix) · `zh-CN` (`/zh/`) · `ko-KR` (`/ko/`)
- **Pages:** dashboard (`/`), contacts, contacts/{id}, leads, deals, pipeline,
  activities, reports, settings — each pre-rendered per language.

## Features 能力

Admin foundation, shadcn/Radix UI, Tailwind CSS, single-source design tokens,
sortable/filterable/paginated data tables, stage-grouped pipeline tables, deal
create/edit dialog, deal detail dialog, contact detail page, Recharts analytics, theme
toggle, multilingual, session-only demo adapter, documented backend plug-in point
(`src/content/DATA-SOURCE.md`). 见 `template.json` 的 `features` 与 `customizationEntries`。

## What this template is NOT 不是

It is not a live application: there is no backend, no authentication, no persistence.
The "New deal / Edit / Delete / Toggle" actions mutate a session-only demo store. 无后端、
无鉴权、无持久化;所有写操作仅改会话内演示状态,刷新重置。
