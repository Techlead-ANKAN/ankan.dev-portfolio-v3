import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL, browserName: "chromium", deviceScaleFactor: 1, trace: "retain-on-failure" },
  webServer: {
    command: "npm run preview",
    url: baseURL,
    reuseExistingServer: false,
  },
});
