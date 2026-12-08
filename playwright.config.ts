import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4321";

export default defineConfig({
  testDir: "./tests",
  testMatch: ["**/e2e/*.spec.ts", "**/accessibility/*.spec.ts"],
  fullyParallel: true,
  workers: 3,
  use: { baseURL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Keep the preview in the foreground so Playwright can manage its lifetime.
    command:
      "npm run preview -- --host 127.0.0.1 --port 4321 --strictPort --ignore-lock",
    url: baseURL,
  },
});
