import { render } from "@marko/vitest";
import { composeStories } from "@storybook/marko";

import * as stories from "./stories";

const { Default } = composeStories(stories);

test("counts remaining characters as you type", async () => {
  const screen = await render(Default);
  const $count = screen.getByText(/characters left/);

  await expect.element($count).toHaveTextContent("50 characters left");

  await screen.getByRole("textbox").fill("hello");

  await expect.element($count).toHaveTextContent("45 characters left");
});
