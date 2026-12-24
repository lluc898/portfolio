import { defineConfig, devices, type Project } from "@playwright/test";

// Scroll-driven motion is checked in every engine that ships it. Firefox still keeps it behind a pref.
// Opt-in (PLAYWRIGHT_ALL_ENGINES=1, set in CI) because WebKit needs system libraries most dev machines lack.
const scrollTimelineEngines: Project[] = process.env.PLAYWRIGHT_ALL_ENGINES
  ? [
      {
        name: "firefox",
        testMatch: /scroll-timeline\.spec\.ts/,
        use: {
          ...devices["Desktop Firefox"],
          launchOptions: { firefoxUserPrefs: { "layout.css.scroll-driven-animations.enabled": true } },
        },
      },
      {
        name: "webkit",
        testMatch: /scroll-(?:timeline|flow-resize)\.spec\.ts/,
        use: { ...devices["Desktop Safari"] },
      },
    ]
  : [];

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://127.0.0.1:4323",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      testIgnore: /mobile-menu\.spec\.ts/,
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"] },
    },
    ...scrollTimelineEngines,
  ],
  webServer: {
    command: "node scripts/serve-dist.mjs",
    url: "http://127.0.0.1:4323/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
