import { render } from "@marko/vitest";
import { composeStories } from "@storybook/marko";

import * as stories from "./stories";

const { Default, Double } = composeStories(stories);

test("Default", async () => {
  const onIncrement = vi.fn();
  const screen = await render(Default, { onIncrement });
  const $btn = screen.getByRole("button");

  await expect.element($btn).toHaveTextContent("0");

  await $btn.click();

  await expect.element($btn).toHaveTextContent("1");
  expect(onIncrement).toHaveBeenCalledOnce();
});

test("Double", async () => {
  const onIncrement = vi.fn();
  const screen = await render(Double, { onIncrement });
  const $btn = screen.getByRole("button");

  await expect.element($btn).toHaveTextContent("0");

  await $btn.click();

  await expect.element($btn).toHaveTextContent("2");
  expect(onIncrement).toHaveBeenCalledOnce();
});
