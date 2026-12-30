import { defineConfig } from "vite";
import marko from "@marko/vite";

export default defineConfig({
  plugins: [marko()],
  build: {
    sourcemap: true, // Generate sourcemaps for all builds.
  },
  environments: {
    ssr: { input: "./src/index.js", build: { outDir: "dist/server" } },
    client: { build: { outDir: "dist/client" } },
  },
});
