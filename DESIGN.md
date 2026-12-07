# Design / 设计

Design language: a rugged all-electric off-road launch aesthetic — studied
generally for layout, kinetic typography and scroll choreography across EV
brand sites. OVERRAND itself is a fictional marque invented for this motion
study; no content, name or asset is copied from or affiliated with any real
manufacturer.
设计语言：硬派纯电越野发布类站点的通用版式、动能字体与滚动编排。OVERRAND 为本研究虚构的品牌；所有内容与素材均为原创，与任何真实厂商无复制或隶属关系。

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
