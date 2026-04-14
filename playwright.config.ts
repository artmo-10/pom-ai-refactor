import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Directory where all test files are discovered
  testDir: './tests',

  // Run all tests in parallel across workers
  fullyParallel: true,

  // Fail the build on CI if any test.only() was accidentally left in
  forbidOnly: !!process.env.CI,

  // Retry failed tests once on CI, never locally
  retries: process.env.CI ? 1 : 0,

  // Limit parallel workers on CI to avoid resource contention
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    // Base URL — all page.goto('/login') calls resolve against this
    baseURL: 'https://the-internet.herokuapp.com',

    // Capture a trace on the first retry of a failed test
    trace: 'on-first-retry',

    // Screenshot only on failure
    screenshot: 'only-on-failure',

    // Video only on failure
    video: 'on-first-retry',

    // Replace all waitForTimeout(2000) guards — Playwright will wait
    // up to this limit for locators and navigations to resolve
    actionTimeout:     10_000,
    navigationTimeout: 15_000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  // Output folder for test artefacts (traces, screenshots, videos)
  outputDir: 'test-results/',
});