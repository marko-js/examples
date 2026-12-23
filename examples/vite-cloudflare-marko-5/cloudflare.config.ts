import { defineConfig } from "cf/config";
import * as entrypoint from "./src/worker.js" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "marko-cloudflare",
    compatibilityDate: "2026-11-01",
    entrypoint,
  },
});
