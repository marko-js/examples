import { render } from "@marko/vitest";
import { composeStories } from "@storybook/marko";

import * as stories from "./stories";

const { Default, Double } = composeStories(stories);

test("Default", async () => {
  const screen = await render(Default);
  const $btn = screen.getByRole("button");

  await expect.element($btn).toHaveTextContent("0");

  await $btn.click();

  await expect.element($btn).toHaveTextContent("1");
  expect(screen.emitted("increment")).toHaveLength(1);
});

test("Double", async () => {
  const screen = await render(Double);
  const $btn = screen.getByRole("button");

  await expect.element($btn).toHaveTextContent("0");

  await $btn.click();

  await expect.element($btn).toHaveTextContent("2");
  expect(screen.emitted("increment")).toHaveLength(1);
});
