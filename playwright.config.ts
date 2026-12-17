import { defineConfig, devices } from "@playwright/test";

const preview = process.env.TEST_PREVIEW === "1";
const port = preview ? 4173 : 5173;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  timeout: 45000,
  expect: { timeout: 10000 },
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    ignoreHTTPSErrors: true,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1000 } } },
    { name: "mobile", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" } },
  ],
  webServer: {
    command: `npm run ${preview ? "preview" : "dev"} -- --host 0.0.0.0 --port ${port}`,
    url: baseURL,
    reuseExistingServer: true,
  },
});