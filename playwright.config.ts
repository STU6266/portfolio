import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4321";
const smoke = "**/browser-smoke/*.spec.ts";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 3,
  updateSnapshots: "none",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    {
      name: "chromium",
      testMatch: ["**/e2e/*.spec.ts", "**/accessibility/*.spec.ts", smoke],
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      testMatch: smoke,
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      testMatch: smoke,
      use: {
        ...devices["Desktop Safari"],
        baseURL: "https://127.0.0.1:4323",
        ignoreHTTPSErrors: true,
      },
    },
    {
      name: "visual",
      testMatch: "**/visual/*.spec.ts",
      snapshotPathTemplate: "{testDir}/visual/baselines/{arg}{ext}",
      use: {
        ...devices["Desktop Chrome"],
        colorScheme: "light",
        reducedMotion: "reduce",
        locale: "en-US",
        timezoneId: "Europe/Vienna",
      },
    },
  ],
  webServer: [
    {
      // Keep the preview in the foreground so Playwright can manage its lifetime.
      command:
        "npm run preview -- --host 127.0.0.1 --port 4321 --strictPort --ignore-lock",
      url: baseURL,
    },
    {
      command: "node tests/https-preview.mjs",
      url: "https://127.0.0.1:4323",
      ignoreHTTPSErrors: true,
    },
  ],
});
