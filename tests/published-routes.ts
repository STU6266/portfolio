import { expect, test as base } from "@playwright/test";

export const staticRoutes = [
  "/",
  "/work",
  "/experience",
  "/about",
  "/resume",
  "/site-engineering",
  "/404",
];

type RouteFixtures = { projectRoutes: string[]; publishedRoutes: string[] };

export const test = base.extend<RouteFixtures>({
  projectRoutes: async ({ page }, use) => {
    await page.goto("/work");
    const links = page
      .getByRole("main")
      .getByRole("link", { name: /Read the .* case study/ });
    await expect(links.first()).toBeVisible();
    const routes = await links.evaluateAll((anchors) =>
      anchors.flatMap((anchor) =>
        anchor instanceof HTMLAnchorElement ? [anchor.pathname] : [],
      ),
    );
    expect(new Set(routes).size).toBe(routes.length);
    expect(routes.every((route) => route.startsWith("/work/"))).toBe(true);
    await use(routes);
  },
  publishedRoutes: async ({ projectRoutes }, use) => {
    await use([...staticRoutes, ...projectRoutes]);
  },
});
