import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" so asset URLs resolve under both version and site paths. / 相对路径以支持子路径部署。
export default defineConfig({
  base: "./",
  plugins: [react()],
  css: { postcss: { plugins: [] } },
  build: { outDir: "dist", sourcemap: false, assetsInlineLimit: 0 },
});
