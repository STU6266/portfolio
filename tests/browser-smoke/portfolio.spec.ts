import { expect, test } from "@playwright/test";

test("the keyboard menu opens, closes and leads to a case study at a narrow width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await expect(skip).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await page.evaluate(() => window.scrollTo(0, 0));

  const menu = page.getByRole("button", { name: "Menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");

  const work = page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Work" });
  await work.focus();
  await page.keyboard.press("Enter");
  await page
    .getByRole("link", { name: "Read the AI Workflow Manager case study" })
    .click();
  await expect(
    page.getByRole("heading", { name: "AI Workflow Manager", exact: true }),
  ).toBeVisible();

  const overview = page.getByRole("heading", { name: "Overview", exact: true });
  const details = page.getByRole("heading", {
    name: "Project details",
    exact: true,
  });
  const [overviewBox, detailsBox] = await Promise.all([
    overview.boundingBox(),
    details.boundingBox(),
  ]);
  expect(overviewBox?.y ?? Infinity).toBeLessThan(detailsBox?.y ?? 0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});

test("case-study media, fonts and navigation run under the production CSP", async ({
  page,
  baseURL,
}) => {
  const origin = new URL("/", baseURL).origin;
  const policyWarnings: string[] = [];
  const offsiteRequests: string[] = [];
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      /content security policy|violates.*directive/i.test(message.text())
    ) {
      policyWarnings.push(message.text());
    }
  });
  page.on("request", (request) => {
    if (
      request.url().startsWith("http") &&
      new URL(request.url()).origin !== origin
    ) {
      offsiteRequests.push(request.url());
    }
  });
  await page.goto("/work/unrealdice");
  const screenshots = page
    .getByRole("region", { name: "Screenshots" })
    .getByRole("img");
  await expect(screenshots).toHaveCount(2);
  for (const screenshot of await screenshots.all()) {
    await screenshot.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        screenshot.evaluate(
          (img) =>
            img instanceof HTMLImageElement &&
            img.complete &&
            img.naturalWidth > 0 &&
            img.currentSrc.endsWith(".webp"),
        ),
      )
      .toBe(true);
    await expect(screenshot).toHaveAttribute("alt", /\S/);
  }
  await page.evaluate(() => document.fonts.ready);
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Résumé" })
    .click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Steven Kemendics" }),
  ).toBeVisible();

  // Every engine can emulate print styles. Chromium's full suite additionally measures the PDF.
  await page.emulateMedia({ media: "print", reducedMotion: "reduce" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.getByRole("region", { name: "Languages" })).toBeVisible();
  expect(
    await page.evaluate(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
  ).toBe(true);
  expect(policyWarnings).toEqual([]);
  expect(offsiteRequests).toEqual([]);
});
