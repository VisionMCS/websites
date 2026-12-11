import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (p) => readFile(new URL(p, root), "utf8");
const exists = (p) => access(new URL(p, root)).then(() => true, () => false);

test("package pins toolchain and exposes full lifecycle scripts", async () => {
  const pkg = JSON.parse(await read("package.json"));
  assert.equal(pkg.type, "module");
  assert.match(pkg.scripts.build, /tsc --noEmit && vite build/);
  assert.ok(pkg.scripts.dev && pkg.scripts.preview && pkg.scripts.typecheck && pkg.scripts.test);
  // packageManager is intentionally omitted so corepack does not try to fetch a pinned pnpm version.
  assert.ok(pkg.engines && /node/.test(JSON.stringify(pkg.engines)));
  // esbuild (via Vite) needs its postinstall binary; approve it so pnpm's build-script gate does not fail.
  assert.ok(pkg.pnpm && Array.isArray(pkg.pnpm.onlyBuiltDependencies) && pkg.pnpm.onlyBuiltDependencies.includes("esbuild"));
  assert.ok(pkg.dependencies.react && pkg.dependencies.three);
});

test("TypeScript config is strict and JSON-resolvable", async () => {
  const ts = JSON.parse(await read("tsconfig.json"));
  assert.equal(ts.compilerOptions.strict, true);
  assert.equal(ts.compilerOptions.jsx, "react-jsx");
  assert.equal(ts.compilerOptions.resolveJsonModule, true);
  assert.equal(ts.compilerOptions.noEmit, true);
});

test("Vite uses relative base for subpath deployment", async () => {
  const vite = await read("vite.config.ts");
  assert.match(vite, /base:\s*["']\.\.\/["']|base:\s*["']\.\/["']/);
});

test("entry HTML mounts main.tsx with no inline module or importmap", async () => {
  const html = await read("index.html");
  assert.match(html, /\/src\/main\.tsx/);
  assert.ok(!/<script type="module">/.test(html), "no inline module script");
  assert.ok(!/importmap/.test(html), "no import map");
});

test("all source modules and assets are present", async () => {
  const files = [
    "src/main.tsx", "src/App.tsx", "src/ui.tsx", "src/vite-env.d.ts",
    "src/i18n.tsx", "src/data/i18n.ts", "src/data/catalog.json", "src/data/gallery.ts",
    "src/three/engine.ts", "src/hooks/useGallery.ts",
    "src/utils/crop.ts",
    "src/styles/tokens.css", "src/styles/global.css",
    "src/components/Nav.tsx", "src/components/Gui.tsx",
    "src/components/GalleryCanvas.tsx", "src/components/ProductPage.tsx",
    "src/components/PrintTile.tsx", "src/components/CartDrawer.tsx",
    "src/pages/GalleryPage.tsx", "src/pages/ShopPage.tsx",
    "src/pages/PrintDetailPage.tsx", "src/pages/CartPage.tsx", "src/pages/WishlistPage.tsx",
    "src/commerce/types.ts", "src/commerce/provider.ts", "src/commerce/client.ts",
    "src/commerce/config.ts", "src/commerce/index.ts", "src/commerce/react.tsx",
    "src/commerce/providers/local.ts", "src/commerce/providers/shopify.ts",
    "public/favicon.svg",
    "public/art/haunted-hall-sheet.jpg",
  ];
  for (const f of files) assert.ok(await exists(f), `missing ${f}`);
  assert.ok(!(await exists("src/index.html")), "no stray single-file source");
});

test("favicon is a static SVG and no secrets are shipped", async () => {
  const svg = await read("public/favicon.svg");
  assert.match(svg.trim(), /^<svg/);
  assert.ok(!/<script|href="http/i.test(svg), "svg has no script or external reference");
  assert.ok(!(await exists(".env")), "no .env file");
});

test("multi-page routing is wired with react-router", async () => {
  const pkg = JSON.parse(await read("package.json"));
  assert.ok(pkg.dependencies["react-router-dom"], "react-router-dom is a dependency");
  const main = await read("src/main.tsx");
  assert.match(main, /HashRouter/); // static hosting: hash routing so deep links survive refresh
  const app = await read("src/App.tsx");
  assert.match(app, /<Routes>/);
  for (const p of ['path="/"', 'path="/shop"', 'path="/print/:id"', 'path="/cart"', 'path="/wishlist"']) {
    assert.ok(app.includes(p), `route ${p} missing`);
  }
  for (const f of ["src/pages/GalleryPage.tsx", "src/pages/ShopPage.tsx", "src/pages/PrintDetailPage.tsx", "src/pages/CartPage.tsx", "src/pages/WishlistPage.tsx"]) {
    const src = await read(f);
    assert.match(src, /react-router-dom/, `${f} should use the router`);
  }
});

test("cart exists as BOTH a page and a drawer popup", async () => {
  const app = await read("src/App.tsx");
  const drawer = await read("src/components/CartDrawer.tsx");
  const ui = await read("src/ui.tsx");
  // route page still present
  assert.ok(app.includes('path="/cart"'), "cart page route kept");
  assert.ok(await exists("src/pages/CartPage.tsx"), "CartPage exists");
  // global drawer mounted in the shell (outside Routes, over every page)
  assert.match(app, /<CartDrawer\s*\/>/);
  assert.match(app, /UiProvider/, "shell wrapped in UiProvider");
  assert.match(app, /openCart|onBag/, "nav bag icon opens the drawer");
  // drawer reuses the SDK cart + links to the page
  assert.match(drawer, /useCommerce/, "drawer reads SDK cart");
  assert.match(drawer, /navigate\("\/cart"\)/, "drawer links to the cart page");
  assert.match(ui, /cartOpen/, "ui context tracks drawer open state");
});
