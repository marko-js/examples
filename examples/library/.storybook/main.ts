import { defineMain } from "@storybook/marko-vite/node";

export default defineMain({
  framework: "@storybook/marko-vite",
  stories: ["../src/**/{,*.}stories.ts"],
  core: {
    disableTelemetry: true,
    disableWhatsNewNotifications: true,
  },
});
