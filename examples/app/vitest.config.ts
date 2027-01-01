import marko from "@marko/vite";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";
const isCI = !!process.env.CI;

export default defineConfig({
  plugins: [marko()],
  test: {
    globals: true,
    coverage: {
      enabled: isCI,
      provider: "istanbul",
      include: ["src/**/*.{ts,marko}"],
    },
    projects: [
      {
        extends: true,
        test: {
          name: "server",
          environment: "node",
          include: ["src/**/{,*.}server.test.ts"],
        },
      },
      {
        extends: true,
        test: {
          name: "browser",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
          },
          include: ["src/**/{,*.}browser.test.ts"],
        },
      },
    ],
  },
});
