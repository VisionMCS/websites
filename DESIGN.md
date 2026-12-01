# Design / 设计

Reference: the published Scout Motors announcement site (scoutmotors.com),
studied for layout, kinetic typography and scroll choreography. This is an
independent recreation for demonstration; no affiliation or endorsement.
参考 Scout Motors 官方发布页的版式、动能字体与滚动编排；独立复刻演示，无隶属关系。

- Near-black bone-and-scarlet palette (#0c0d0b / #f2efe4 / #e63329), Archivo
  condensed display type (variable width axis), JetBrains Mono labels.
  近黑底、骨白主文、绯红强调；Archivo 窄体大标题与等宽标签。
- Motion language: split-character headline reveals, clip-path wipes,
  sticky-pinned horizontal archive, dual marquees, count-ups, parallax bands,
  film grain, trailing cursor. All implemented without runtime dependencies
  in src/motion.ts and gated by prefers-reduced-motion.
  动效语言：逐字标题入场、擦除揭幕、钉住横向档案、双跑马灯、数字滚动、
  视差影像带、胶片颗粒与跟随光标；全部在 src/motion.ts 内零依赖实现，
  并遵循 prefers-reduced-motion 静态回退。
- Sharp corners, full-bleed media, uppercase mono eyebrows; editorial density
  stays on sub pages while the home page is a single scroll narrative.
  直角、满幅影像、等宽大字眉标；子页保持编辑式密度，首页为单条滚动叙事。
