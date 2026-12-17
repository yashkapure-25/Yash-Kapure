import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  esbuild: { jsx: "automatic" },
  build: {
    modulePreload: false,
    rollupOptions: { input: { portfolio: "index.html", aws: "aws.html" } },
  },
});
