import preview from "#storybook/preview";

import Template from "./index.marko";

const meta = preview.meta({
  title: "CharCount",
  component: Template,
  args: { name: "message", max: 50, placeholder: "Say hello…" },
});

export const Default = meta.story();

export const ShortLimit = meta.story({ args: { max: 10 } });
