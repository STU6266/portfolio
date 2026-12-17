import { expect, test } from "@playwright/test";

const views = [
  { name: "home-desktop", path: "/", width: 1440, height: 1000 },
  { name: "home-mobile", path: "/", width: 390, height: 844 },
  { name: "work-desktop", path: "/work", width: 1440, height: 1000 },
  {
    name: "ai-workflow-manager-desktop",
    path: "/work/ai-workflow-manager",
    width: 1440,
    height: 1000,
  },
  { name: "mobile-navigation", path: "/", width: 390, height: 844 },
];

for (const { name, path, width, height } of views) {
  test(name, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(path, { waitUntil: "load" });
    if (name === "mobile-navigation") {
      await page.getByRole("button", { name: "Menu" }).click();
    }
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images]
          .filter(
            (image) => image.getBoundingClientRect().top < window.innerHeight,
          )
          .map((image) => image.decode()),
      );
    });
    await expect(page).toHaveScreenshot(`${name}.png`, {
      animations: "disabled",
      caret: "hide",
      scale: "css",
      maxDiffPixelRatio: 0.0025,
    });
  });
}
