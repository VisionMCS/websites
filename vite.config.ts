import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/postcss";
import { defineConfig } from "vite";

// Tailwind v4 runs through the PostCSS package rather than @tailwindcss/vite so
// the toolchain stays version-agnostic next to Vite 8; the design-token bridge
// lives in src/styles/globals.css and tokens.css remains the single authored
// source of variables.
// Tailwind v4 通过 PostCSS 包接入（而非 @tailwindcss/vite），以在 Vite 8 旁保持工具链
// 版本无关；设计令牌桥接位于 src/styles/globals.css，tokens.css 仍是唯一手写变量源。
export default defineConfig({
  base: "./",
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
