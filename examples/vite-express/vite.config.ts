import type { Request, Response } from "express";
import { defineConfig } from "vite";
import marko from "@marko/vite";

export default defineConfig({
  build: {
    sourcemap: true, // Generate sourcemaps for all builds.
  },
  environments: {
    ssr: { input: "./src/index.ts", build: { outDir: "dist/server" } },
    client: { build: { outDir: "dist/client" } },
  },
  plugins: [
    marko(),
    {
      name: "preview",
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          try {
            const { router } = (await server.ssrLoadModule(
              "./src/index.ts",
            )) as typeof import("./src/index.ts");
            router(req as Request, res as Response, next);
          } catch (err) {
            next(err);
          }
        });
      },
    },
  ],
});
