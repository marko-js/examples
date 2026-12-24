import { defineConfig } from "vite";
import marko from "@marko/vite";

export default defineConfig({
  plugins: [marko()],
  build: {
    assetsInlineLimit: 0, // This is currently a work around for loading the favicon since datauri does not work.
  },
  environments: {
    ssr: { input: "./src/index.js", build: { outDir: "dist/server" } },
    client: { build: { outDir: "dist/client" } },
  },
});
