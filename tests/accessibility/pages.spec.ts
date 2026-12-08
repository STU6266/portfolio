import AxeBuilder from "@axe-core/playwright";
import { expect } from "@playwright/test";

import { staticRoutes, test } from "../published-routes";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const route of staticRoutes) {
  test(`${route} passes automated WCAG A and AA checks`, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const result = await new AxeBuilder({ page }).withTags(tags).analyze();
    expect(result.violations).toEqual([]);
  });
}

test("every published case study passes automated WCAG A and AA checks", async ({
  page,
  projectRoutes,
}) => {
  test.setTimeout(90_000);
  for (const route of projectRoutes) {
    await test.step(route, async () => {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      const result = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(result.violations).toEqual([]);
    });
  }
});

test("open mobile navigation passes automated WCAG A and AA checks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const result = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(result.violations).toEqual([]);
});
