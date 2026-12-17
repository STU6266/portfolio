import { expect, test } from "@playwright/test";
import { site } from "../../src/config/site";
import { currentPosition } from "../../src/data/experience";

const personalPages = [
  { path: "/experience", title: "Experience", nav: "Experience" },
  { path: "/about", title: "About", nav: "About" },
  { path: "/resume", title: site.name, nav: "Résumé" },
  {
    path: "/site-engineering",
    title: "How this website is built",
    nav: "How this website is built",
  },
];

test("personal pages are reachable through site navigation and retain the production policy", async ({
  page,
}) => {
  const violations: string[] = [];
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      message.text().includes("Content Security Policy")
    ) {
      violations.push(message.text());
    }
  });

  await page.goto("/");
  for (const { path, title, nav } of personalPages) {
    const engineering = path === "/site-engineering";
    const navigation = page.getByRole("navigation", {
      name: engineering ? "Contact and profiles" : "Primary",
    });
    await navigation.getByRole("link", { name: nav, exact: true }).click();
    await expect(page).toHaveURL(path);
    await expect(
      page.getByRole("heading", { name: title, level: 1, exact: true }),
    ).toBeVisible();

    if (!engineering) {
      await expect(
        navigation.getByRole("link", { name: nav, exact: true }),
      ).toHaveAttribute("aria-current", "page");
    }

    const csp = await page
      .locator('meta[http-equiv="content-security-policy" i]')
      .getAttribute("content");
    expect(csp).toMatch(/script-src[^;]*'sha256-/);
    expect(csp).toMatch(/style-src[^;]*'sha256-/);
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval/);
    await page.evaluate(() => document.fonts.ready);
  }

  const footer = page.getByRole("navigation", { name: "Contact and profiles" });
  for (const { href, label } of site.contactLinks) {
    await expect(footer.getByRole("link", { name: label })).toHaveAttribute(
      "href",
      href,
    );
  }
  expect(violations).toEqual([]);
});

test("mobile keyboard navigation reaches the résumé and restores a closed menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/experience");
  const menu = page.getByRole("button", { name: "Menu" });
  const primary = page.getByRole("navigation", { name: "Primary" });

  for (let index = 0; index < 3; index++) await page.keyboard.press("Tab");
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  for (const { label } of site.navigation) {
    await page.keyboard.press("Tab");
    await expect(
      primary.getByRole("link", { name: label, exact: true }),
    ).toBeFocused();
  }
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/resume");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("experience and résumé share the current role, education and published evidence", async ({
  page,
}) => {
  await page.goto("/experience");
  const timeline = page.getByRole("region", {
    name: "Professional experience",
  });
  await expect(timeline.getByRole("heading", { level: 3 })).toHaveText([
    currentPosition.employer,
    "Interspar",
    "McDonald’s",
  ]);
  await expect(
    timeline.getByText("Percentages are approximate figures from my CV."),
  ).toBeVisible();

  const capabilities = page.getByRole("region", {
    name: "Technical capabilities",
  });
  await expect(capabilities.getByText("Planned project work")).toBeVisible();
  await expect(
    capabilities.getByText("Coursework", { exact: true }),
  ).toBeVisible();
  await expect(
    capabilities.getByRole("link", { name: "This portfolio" }),
  ).toHaveAttribute("href", "/site-engineering");

  await page.goto("/resume");
  const resume = page.getByRole("main");

  const learning = resume
    .locator(".capability-item")
    .filter({ hasText: "Kotlin and Spring Boot" });
  await expect(learning.getByText("Current learning")).toBeVisible();
  await expect(
    resume
      .locator(".capability-item")
      .filter({ hasText: "Python, C# and SQL" })
      .getByText("Coursework"),
  ).toBeVisible();
  await expect(resume.getByText(currentPosition.role)).toBeVisible();
  await expect(
    resume.getByText("Requirements completed December 2026", { exact: true }),
  ).toBeVisible();
  await expect(
    resume.getByText("German — native · English — C1"),
  ).toBeVisible();
  await expect(
    resume
      .getByRole("region", { name: "Selected projects" })
      .getByRole("link", { name: "AI Workflow Manager" }),
  ).toHaveAttribute("href", "/work/ai-workflow-manager");
  await expect(
    resume.getByText("SystemCERT · ISO/IEC 17024 · 2018"),
  ).toBeVisible();
  await expect(
    resume.locator(".credentials-list li").filter({ hasText: "2026" }),
  ).toHaveCount(3);
});

test("the public CV downloads as a PDF", async ({ page }) => {
  await page.goto("/resume");
  const link = page.getByRole("link", { name: "Download CV (PDF)" });
  const path = "/steven-kemendics-resume.pdf";
  await expect(link).toHaveAttribute("href", path);
  const response = await page.request.get(path);
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  const pending = page.waitForEvent("download");
  await link.click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe(path.slice(1));
  expect(await download.failure()).toBeNull();
});

test("the résumé prints as one legible A4 page without site chrome", async ({
  page,
}) => {
  await page.goto("/resume");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".resume-download")).toBeHidden();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole("banner", { includeHidden: true })).toBeHidden();
  await expect(
    page.getByRole("contentinfo", { includeHidden: true }),
  ).toBeHidden();
  await expect(page.getByRole("region", { name: "Languages" })).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Profile" }).getByText(site.profile),
  ).toHaveCSS("font-size", "14px");

  await expect(
    page.getByRole("heading", { name: "Professional experience" }),
  ).toHaveCSS("font-size", "16px");

  const pdf = new TextDecoder("latin1").decode(
    await page.pdf({ preferCSSPageSize: true }),
  );
  // Chromium emits a Page dictionary for each physical sheet.
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
  const a4 = pdf.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/);
  expect(Number(a4?.[1])).toBeCloseTo(595, -1);
  expect(Number(a4?.[2])).toBeCloseTo(842, -1);
});
