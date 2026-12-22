import { expect as moduleExpect, test } from "vitest";
import { page } from "vitest/browser";

test("module-level expect.element works", async () => {
  document.body.innerHTML = "<p>hello</p>";
  await moduleExpect.element(page.getByText("hello")).toBeVisible();
});

test("test context expect.element fails", async ({ expect }) => {
  document.body.innerHTML = "<p>hello</p>";
  // Type-checks, since the context's `expect` is typed `ExpectStatic`,
  // but throws: TypeError: expect.element is not a function
  await expect.element(page.getByText("hello")).toBeVisible();
});
