# WEBSITE handoff

- Confirmed scope: Phase 1 = CRM only (Admin Foundation + CRM). Projects and
  E-commerce are out of scope for this template.
- Stack: React 19.2 + TS + Vite 8 + pnpm@11.2.2; Tailwind v4 + shadcn/Radix +
  TanStack Table + Recharts + RHF/Zod. Design tokens single-sourced in tokens.css.
- Routing: SSG multi-page, zero router library; contact detail pre-rendered per id.
- Data: language-neutral entities in src/content/data, copy/enum labels in locales.
- Demo boundary: NO backend. All writes are session-only and reset on refresh;
  nothing is sent/persisted and success is never fabricated.
- Delivery (per approved decision D): source ZIP + build/test report + site console
  artifact. No GitHub push, no PR, no Apps template registration, no other template
  modified.
- Verified-by-browser items are recorded separately from HTTP/cloud-build results.
