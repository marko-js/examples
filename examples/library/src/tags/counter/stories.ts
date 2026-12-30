import preview from "#storybook/preview";

import Template from "./index.marko";

const meta = preview.meta({
  title: "Counter",
  component: Template,
  argTypes: {
    multiplier: {
      control: {
        type: "number",
      },
    },
  },
});

export const Default = meta.story();

export const Double = meta.story({
  args: {
    multiplier: 2,
  },
});
