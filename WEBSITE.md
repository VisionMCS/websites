# WEBSITE.md — B2B Digital Manufacturing handoff

Not an executable instruction. It records confirmed requirements for this site and
travels inside the private source archive; it is not part of the public build.
非可执行指令。记录本站已确认需求，随私有源码包保存，不属于公开构建产物。

## Site

- Site name: `B2B Digital Manufacturing`
- siteId: `daf30060-40cd-4a66-9001-96b36d9964fe`
- Template: `company` branch `templates/company` (React 19 + TypeScript + Vite, static generation)
- Stack, commands and editing map: see `package.json`, `AGENTS.md`, `README.md`, `DESIGN.md`.

## Confirmed requirements

- Industry: digital precision manufacturing / custom industrial components (B2B foreign trade).
- Brand: original fictional brand **VANTOR Precision Manufacturing** (中文：万拓精密制造;
  한국어：반토르 정밀제조). Original logo glyph, favicon and copy only.
- Reference: protolabs.com informed the information architecture, section hierarchy and
  enterprise tone **only**. No source code, CSS, JS, logo, brand text, imagery, certification
  marks or other protected material were copied.
- Languages: three complete dictionaries, `en-US` default at the root path, `zh` prefix,
  `ko` prefix. Structure, `nav.href` and every collection record id are identical across
  languages. Page copy follows the site's own language, not the conversation language.
- Required pages (all registry-driven, no per-page branches): `/`, `/services/`,
  `/services/{id}/`, `/industries/`, `/industries/{id}/`, `/case-studies/`,
  `/case-studies/{id}/`, `/contact/`. Service and industry details are one reusable
  component rendered from data.
- Visual: light professional industrial system, fine borders, restrained rounding, no large
  gradients or glow. Design tokens in `src/styles/tokens.css`.
- Motion: CSS transitions + IntersectionObserver only, no new dependencies. Hidden reveal
  states require the `.js` class added at hydration, and `prefers-reduced-motion` removes
  them entirely. Observers and animation frames are cleaned up on unmount. Native link and
  button behaviour and visible focus are preserved; no custom keyboard navigation was added.

## SDK integration (this round)

- Layout iframe SDK: `public/website-sdk.js` (bundled from the Website Suite, copied
  unmodified), referenced by `index.html` and rewritten to the version root for every
  page in `scripts/html.mjs`. It reports embedded height + anchors to the site console and
  is inert when the page is opened on its own. Guarded by `tests/content.test.mjs`.
- Backend SDK adapter (seam, not connected): `src/integrations/sdk.js` exposes `getSdk()`
  with `submitInquiry`, `trackEvent` and `trackPageView`; `SdkProvider.tsx` wraps the app
  with a no-op provider. `sdkConfig.enabled` is `false` and `endpoint` is `null`, so every
  call returns `{ status: "unconfigured" }` — nothing is transmitted, stored or logged, and
  no reply is promised. The inquiry form records only a local event count. When a real
  service exists, replace this single adapter file and flip `enabled`; no component edits.

## Prohibited claims (do not add later without customer data)

- No real customers, client logos, testimonials, reviews or delivered projects.
- Case studies, capability figures, tolerances, batch sizes and lead-time statements are
  **demonstration placeholders** and are labelled as such on the pages.
- Certification entries are placeholders: no certificate is claimed for this fictional brand
  and no certification body is represented. Replace with audited certificates.
- No promised response or quotation turnaround. `contact.responseValue` explicitly states
  that no service level is claimed.

## Unconnected backend (important)

`runtimeCapabilities` is empty: there is no form submission, database or file storage service.

- The inquiry form on `/contact/` only validates fields in the browser and shows a local
  preview. Nothing is transmitted, stored, logged or uploaded, and no reply is promised.
  This is stated in all three languages on the page (`contact.backendNotice`).
- Selected files are listed by name in memory only; there is no upload.
- Values are never persisted (no storage is available in the sandboxed runtime anyway).
- Before real enquiries can be collected, the site owner must connect: a form submission
  endpoint or managed inquiry service, object storage for drawings with server-side size and
  type limits, spam protection plus consent capture, a notification/CRM route, and a privacy
  notice with a retention policy. The page lists these requirements.
- `business.email` in `src/content/business.json` stays `null`, so the contact block keeps its
  unconfigured state and no mail address is invented.

## Asset provenance

Photographs are licensed stock from Burst by Shopify, recorded per file with author, photo
page URL and license in `ASSET-CREDITS.json`. Three template images are reused for resource
cards. Alt text describes what the photograph actually shows; none of them depict a real
customer project. The favicon and brand mark are original work for this template.

## Verification status

- Local: dependency-free checks only (JSON parse, path segment rules, cross-locale shape and
  id equality, referenced files and credits, `tests/content|locales|authoring`).
- Cloud: build, TypeScript check, `tests/pages.test.mjs` and static page generation.
- Do not run `pnpm install`, `pnpm build` or dependency-based tests in the agent sandbox.
