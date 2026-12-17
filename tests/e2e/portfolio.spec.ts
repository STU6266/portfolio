import { expect } from "@playwright/test";
import { site } from "../../src/config/site";
import { projectPath } from "../../src/lib/projects";
import { test } from "../published-routes";

test("homepage exposes selected work and the full AI Workflow Manager case study without hover", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "I build APIs and tools for everyday work.",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Open to junior software development opportunities."),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Selected work" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View case study", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("~25%", { exact: true })).toBeVisible();

  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Work" })
    .click();
  await expect(page).toHaveURL(/\/work\/?$/);
  await expect(
    page.getByRole("link", { name: "Work", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await page
    .getByRole("link", { name: "Read the AI Workflow Manager case study" })
    .click();
  await expect(page).toHaveURL(/\/work\/ai-workflow-manager\/?$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "AI Workflow Manager" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Why verification is a separate step" }),
  ).toBeVisible();
  const flow = page.getByRole("figure", {
    name: "One valid task sequence",
  });
  await expect(flow.getByRole("listitem")).toHaveText([
    "Pending",
    "Ready",
    "Running",
    "Verifying",
    "Passed",
  ]);
  await expect(page.getByText("Source code is private.")).toBeVisible();
  await expect(page.locator("main header a[href^='http']")).toHaveCount(0);
});

test("old case study bookmarks lead to the work index", async ({ page }) => {
  await page.goto("/work/printtune/");
  await expect(page).toHaveURL(/\/work\/?$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Work" }),
  ).toBeVisible();
});

test("keyboard users can skip from the header to the main content", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("mobile disclosure supports keyboard, Escape and navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Menu" });
  const primaryNav = page.getByRole("navigation", {
    name: "Primary",
    includeHidden: true,
  });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toHaveAttribute("aria-controls", "primary-navigation");
  await expect(primaryNav).toBeHidden();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(primaryNav.getByRole("link", { name: "Home" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(primaryNav).toBeHidden();

  // Keep this selection on the same document to verify the menu closes and returns focus.
  await toggle.click();
  const about = primaryNav.getByRole("link", { name: "About" });
  await expect(about).toHaveAttribute("href", "/about");
  await about.evaluate((link) => {
    link.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
  });
  await about.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();

  await toggle.click();
  await primaryNav.getByRole("link", { name: "Work" }).click();
  await expect(page).toHaveURL(/\/work\/?$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("mobile navigation remains available without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 360, height: 800 },
  });
  try {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Work" })
      .click();
    await expect(page).toHaveURL(/\/work\/?$/);
  } finally {
    await page.close();
  }
});

test("unknown routes return the custom 404 with a way back home", async ({
  page,
}) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Go to homepage" }).click();
  await expect(page).toHaveURL("/");
});

for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
  test(`all pages fit a ${width}px viewport`, async ({
    page,
    publishedRoutes,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of publishedRoutes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const overflows = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(overflows, route).toBe(false);
    }
  });
}

test("all internal links and in-page targets resolve", async ({
  page,
  request,
  publishedRoutes,
}) => {
  const checkedPaths = new Set<string>();
  for (const route of publishedRoutes) {
    await page.goto(route);
    const targets = await page.locator("a[href]").evaluateAll((anchors) =>
      anchors.flatMap((anchor) => {
        if (
          !(anchor instanceof HTMLAnchorElement) ||
          anchor.origin !== location.origin
        )
          return [];
        return [
          {
            path: anchor.pathname,
            hash: anchor.hash,
            hasTarget:
              !anchor.hash ||
              Boolean(document.getElementById(anchor.hash.slice(1))),
          },
        ];
      }),
    );
    for (const { path, hash, hasTarget } of targets) {
      if (hash) {
        expect(path).toBe(new URL(page.url()).pathname);
        expect(hasTarget, `${path}${hash}`).toBe(true);
      }
      if (!hash && !checkedPaths.has(path)) {
        const response = await request.get(path);
        expect(response.ok(), path).toBe(true);
        checkedPaths.add(path);
      }
    }
  }
});

test("production CSP permits bundled assets and fonts stay on the same origin", async ({
  page,
}) => {
  const blocked: string[] = [];
  const fonts: string[] = [];
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      message.text().includes("Content Security Policy")
    ) {
      blocked.push(message.text());
    }
  });
  page.on("response", (response) => {
    if (response.request().resourceType() === "font" && response.ok())
      fonts.push(response.url());
  });

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const csp = await page
    .locator('meta[http-equiv="content-security-policy" i]')
    .getAttribute("content");
  expect(csp).toMatch(/script-src[^;]*'sha256-/);
  expect(csp).toMatch(/style-src[^;]*'sha256-/);
  expect(csp).not.toMatch(/unsafe-inline|unsafe-eval/);
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  expect(fonts.length).toBeGreaterThanOrEqual(2);
  expect(
    fonts.every((url) => new URL(url).origin === new URL(page.url()).origin),
  ).toBe(true);
  expect(blocked).toEqual([]);
});

test("the homepage and Work page share featured order and expose distinct additional work", async ({
  page,
}) => {
  await page.goto("/");
  const selected = page
    .getByRole("region", { name: "Selected work" })
    .getByRole("heading", { level: 3 });
  await expect(selected.first()).toBeVisible();
  const featuredTitles = await selected.allTextContents();

  await page.goto("/work");
  const featured = page.getByRole("region", { name: "Featured work" });
  await expect(featured.getByRole("heading", { level: 3 })).toHaveText(
    featuredTitles,
  );
  const additional = page
    .getByRole("region", { name: "Additional work" })
    .getByRole("heading", { level: 3 });
  await expect(additional.first()).toBeVisible();
  expect(
    (await additional.allTextContents()).some((title) =>
      featuredTitles.includes(title),
    ),
  ).toBe(false);
  await expect(
    page.getByText("Team contributor · Integration and stabilization"),
  ).toBeVisible();
});

test("current focus follows the configured entry and omits unavailable projects", async ({
  page,
  projectRoutes,
}) => {
  const path = projectPath(site.currentProjectId);
  const focus = page.getByRole("complementary");

  if (!projectRoutes.includes(path)) {
    await page.goto("/");
    await expect(focus).toHaveCount(0);
    return;
  }

  await page.goto(path);
  const title = await page.getByRole("heading", { level: 1 }).innerText();
  await page.goto("/");
  await expect(focus.getByRole("heading", { level: 2 })).toHaveText(title);
  await expect(
    focus.getByRole("link", { name: "View case study" }),
  ).toHaveAttribute("href", path);
});

test("each published case study has a heading, project details and HTTPS project links", async ({
  page,
  projectRoutes,
}) => {
  for (const route of projectRoutes) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page.getByRole("complementary", { name: "Project details" }),
    ).toBeVisible();

    // Validate the rendered links without making CI depend on the linked sites' uptime.
    const links = await page
      .getByRole("main")
      .locator("header .actions a")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
      );
    if (!links.length) {
      await expect(
        page.locator("main header").getByText("Source code is private."),
      ).toBeVisible();
    }
    for (const link of links) expect(new URL(link).protocol).toBe("https:");
  }
  await page.goto("/work/unrealdice");
  await expect(
    page.getByRole("link", { name: "Open unrealDice" }),
  ).toHaveAttribute("href", "https://unrealdice.onrender.com");
  await page.goto("/work/speed-dungeon");
  await expect(
    page.getByRole("link", { name: "Open Speed Dungeon" }),
  ).toHaveAttribute("href", "https://speed-dungeon.onrender.com");
});

test("image and gallery screenshots load optimized responsive assets under CSP", async ({
  page,
}) => {
  const blocked: string[] = [];
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      message.text().includes("Content Security Policy")
    ) {
      blocked.push(message.text());
    }
  });

  for (const [route, count] of [
    ["/work/unrealdice", 2],
    ["/work/speed-dungeon", 1],
  ] as const) {
    await page.goto(route);
    const screenshots = page
      .getByRole("region", { name: "Screenshots" })
      .getByRole("img");
    await expect(screenshots).toHaveCount(count);
    for (const [index, image] of (await screenshots.all()).entries()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveAttribute("alt", /\S/);
      await expect(image).toHaveAttribute(
        "loading",
        index === 0 ? "eager" : "lazy",
      );
      if (index === 0)
        await expect(image).toHaveAttribute("fetchpriority", "high");
      await expect(image).toHaveAttribute("srcset", /\.webp\s+\d+w,/);
      await expect(image).toHaveAttribute("sizes", /vw/);
      await expect(image).toHaveAttribute("width", /^[1-9]\d*$/);
      await expect(image).toHaveAttribute("height", /^[1-9]\d*$/);
      await expect
        .poll(() =>
          image.evaluate((img) => {
            if (
              !(img instanceof HTMLImageElement) ||
              !img.complete ||
              !img.naturalWidth
            )
              return false;
            return new URL(img.currentSrc).origin === location.origin;
          }),
        )
        .toBe(true);
    }
  }
  expect(blocked).toEqual([]);
});
