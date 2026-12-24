# ASSET-MAP — assets ↔ public ↔ provenance 素材映射

| Asset | File | Referenced by | Credit |
| --- | --- | --- | --- |
| Brand logo / favicon | `public/favicon.svg` | `brand.logo.src`, `index.html` | `ASSET-CREDITS.json` |
| Layout SDK | `public/website-sdk.js` | `index.html` + `scripts/html.mjs` rewrite | `ASSET-CREDITS.json` |
| Icons | npm `lucide-react` (not a file) | `components/admin/icons.tsx` | `ASSET-CREDITS.json` (Lucide, ISC) |
| UI primitives | vendored `components/ui/*` | pages & crm components | `ASSET-CREDITS.json` (shadcn/Radix, MIT) |
| Charts | npm `recharts` | `components/crm/Charts.tsx` | dependency, MIT |

No stock photographs are bundled; all imagery is code or generated placeholders. 未内置
任何库存图片;所有图像均为代码或占位图形。To add real media, place it under `public/`
(or `media/`) and register author/source/license/licenseUrl in `ASSET-CREDITS.json`.
