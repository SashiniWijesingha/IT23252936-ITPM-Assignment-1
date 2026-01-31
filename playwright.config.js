// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright test configuration
 * https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Location of test files
  testDir: './',

  // Match all Playwright spec files
  testMatch: '**/*.spec.js',

  // Run tests in parallel where possible
  fullyParallel: true,

  // Fail CI builds if test.only is accidentally committed
  forbidOnly: !!process.env.CI,

  // Retry failed tests only in CI
  retries: process.env.CI ? 2 : 0,

  // Limit workers in CI, use full CPU locally
  workers: process.env.CI ? 4 : "75%",
  // workers: 1,
  // workers: process.env.CI ? 2 : 2,


  // Generate HTML test report
  reporter: 'html',

  // Shared settings for all test projects
  use: {
    // Capture trace only on first retry of a failed test
    trace: 'on-first-retry',

    // Timeouts tuned for external websites
    navigationTimeout: 30000,
    actionTimeout: 10000,
  },

  // Browser and device configurations
  projects: [
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },

    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },

    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],

  // Optional local dev server configuration
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
