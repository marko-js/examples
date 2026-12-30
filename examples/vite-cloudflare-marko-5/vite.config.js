import { cloudflare } from "@cloudflare/vite-plugin";
import marko from "@marko/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [marko(), cloudflare()],
});
