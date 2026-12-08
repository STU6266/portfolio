import { expect } from "@playwright/test";
import { test } from "../published-routes";

test("pages have distinct metadata and use only a configured public origin", async ({
  page,
  request,
  publishedRoutes,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  let origin: string | undefined;

  for (const route of publishedRoutes) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    const title = await page.title();
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(title).toMatch(/\S/);
    expect(description).toMatch(/\S/);
    expect(titles.has(title), title).toBe(false);
    expect(descriptions.has(description ?? ""), route).toBe(false);
    titles.add(title);
    descriptions.add(description ?? "");

    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      title,
    );
    await expect(
      page.locator('meta[property="og:description"]'),
    ).toHaveAttribute("content", description ?? "");
    const canonical = page.locator('link[rel="canonical"]');
    if (route === "/404") {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex",
      );
      await expect(canonical).toHaveCount(0);
      continue;
    }

    if (route === "/" && (await canonical.count()) > 0) {
      origin = new URL((await canonical.getAttribute("href")) ?? "").origin;
    }
    if (!origin) {
      await expect(canonical).toHaveCount(0);
      await expect(
        page.locator('meta[property="og:url"], meta[property="og:image"]'),
      ).toHaveCount(0);
      continue;
    }

    expect(origin).toMatch(/^https:\/\//);
    const canonicalUrl = new URL((await canonical.getAttribute("href")) ?? "");
    expect(canonicalUrl.origin).toBe(origin);
    expect(canonicalUrl.pathname.replace(/\/$/, "")).toBe(
      route.replace(/\/$/, ""),
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      canonicalUrl.href,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      `${origin}/social-card.png`,
    );
  }

  const image = await request.get("/social-card.png");
  expect(image.ok()).toBe(true);
  expect(image.headers()["content-type"]).toContain("image/png");
  const robots = await (await request.get("/robots.txt")).text();
  const sitemap = await request.get("/sitemap-index.xml");
  if (origin) {
    expect(robots).toContain(`Sitemap: ${origin}/sitemap-index.xml`);
    expect(sitemap.ok()).toBe(true);
  } else {
    expect(robots).not.toContain("Sitemap:");
    expect(sitemap.status()).toBe(404);
  }
});
