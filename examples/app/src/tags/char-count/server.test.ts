import { render } from "@marko/vitest/server";
import { composeStories } from "@storybook/marko";

import * as stories from "./stories";

for (const [name, story] of Object.entries(composeStories(stories))) {
  test(name, async () => {
    const { container } = await render(story);
    expect(container).toMatchSnapshot();
  });
}
