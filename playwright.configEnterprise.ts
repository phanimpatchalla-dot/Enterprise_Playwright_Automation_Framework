import * as path from 'path';  // node.js file path module. path.join()to join paths for diff OS

import { defineConfig, devices } from '@playwright/test'; // gives access to playwright test config and test runner
import dotenv from 'dotenv';// reads environment variables from .env file and loads them into process.env
import { getStorageStatePath, TimeOut, ConfigHelper } from 'power-platform-playwright-toolkit'; // custome third-party toolkit for playwright with helper functions and constants
import { getEnvironmentConfig } from './utils/common';  // instead of putting everything directly into playwright.config.ts, they have a configuration abstraction.
import { validateAuthState } from './utils/validate-auth-state'; //checks whether the saved authentication state exists/is valid.

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '.env') });

const playwrightTestRunName = 'Playwright Power Platform E2E Tests';

// Check all required environment variables
// Skip storage state validation in CI, when listing files, or in worker processes
const isMainProcess = !process.env.TEST_WORKER_INDEX && !process.env.PLAYWRIGHT_WORKER;
if (!process.argv.includes('list-files') && !process.env.CI && isMainProcess) {
  try {
    const validationResult = validateAuthState();

    if (!validationResult.valid) {
      console.log('===========================================================');
      console.error(`❌ ${validationResult.message}`);
      console.log('===========================================================');
      process.exit(1);     // fails the test process immediately if the auth state is invalid, preventing tests from running with an invalid state.
    }
  } catch (error: any) {
    // In case auth config is incomplete (e.g., missing KeyVault vars in CI), skip validation
    console.log(`⚠️  Skipping storage state validation (auth config incomplete): ${error.message}`);
  }
}

/**
 * Playwright configuration for Power Platform E2E Tests
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  name: playwrightTestRunName,                               // Just gives the config name
  
  /* Global setup and teardown */     // global setup -> environment/authentication/ global prerequisites -> workers -> tests
  globalSetup: require.resolve('./globals/global-setup'),
  globalTeardown: require.resolve('./globals/global-teardown'),

  /* Run tests in files in parallel */
  fullyParallel: !process.env.CI,

  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,

  /* Retry configuration */
  repeatEach: getEnvironmentConfig().repeatEach,
  retries: process.env.CI ? 2 : 0,

  /* Test directory and matching */
  testDir: getEnvironmentConfig().testDirectory,
  timeout: getEnvironmentConfig().testTimeout,
  testMatch: ['**/*.+(spec|test|setup).+(ts|js|mjs)'],
  testIgnore: [
    // All tests should run
  ],

  /* Worker configuration */
  workers: getEnvironmentConfig().workers,

  /* Output directory */
  outputDir: path.join(getEnvironmentConfig().outputDirectory, 'artifacts'),

  /* Reporting slow tests */
  reportSlowTests: null,

  /* Expect configuration */
  expect: {
    timeout: TimeOut.DefaultWaitTime,
  },

  /* Reporters */
  reporter: [
        ['list'],
        ['html', { outputFolder: 'playwright-report', open: isCI ? 'never' : 'on-failure' }],
        ['allure-playwright', { outputFolder: 'allure-results', detail: true, suiteTitle: true }],
        ['junit', { outputFile: 'test-results/results.xml' }],
        ['json', { outputFile: 'test-results/results.json' }],
    ],

  /* Shared settings for all projects */
  use: {
    ...devices['Desktop Chrome'],
    /* Base URL */
    baseURL: "https://restful-booker.herokuapp.com",

    /* Browser options */
    browserName: 'chromium',
    headless: getEnvironmentConfig().headless,
    viewport: { width: 1920, height: 1080 },

    /* Capture options */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    /* Timeouts */
    actionTimeout: TimeOut.OneMinuteTimeOut,
    navigationTimeout: TimeOut.OneMinuteTimeOut,

    /* HTTP options */
    ignoreHTTPSErrors: true,
    acceptDownloads: true,

    /* Locale */
    locale: 'en-US',

    /* Permissions */
    permissions: ['clipboard-read', 'clipboard-write'],

    /* Launch options */
    launchOptions: {
      args: ['--start-maximized', '--window-size=1920,1080'],
    },
  },

  /* Projects for different test types */ 
  // a different test configuration/execution target ( different tests/test directory/ storage state/ browser config/ diff dependenceis) for each project.
  projects: [
      // 1) Authentication setup — runs once, captures storage state.
        {
            name: 'setup-auth',
            testMatch: /.*\.setup\.ts/,
            use: { ...devices['Desktop Chrome'] },   // for chrome browser. creats separate test execution for each browser and runs tests
        },
{
            name: 'setup-auth',
            testMatch: /.*\.setup\.ts/,
            use: { ...devices['Desktop Firefox'] },   // for firefox browser
        },

        // 2) Standard authenticated specs — reuse storage state.
        {
            name: 'authenticated',
            dependencies: ['setup-auth'],
            testIgnore: [/.*\.setup\.ts/, /.*login\.spec\.ts/],
            use: {
                ...devices['Desktop Chrome'],
                storageState: APP_CONSTANTS.STORAGE_PATH,
            },
        },

        // 3) Login specs — fresh session, no persisted storage.
        {
            name: 'unauthenticated',
            testMatch: /.*login\.spec\.ts/,
            use: {
                ...devices['Desktop Chrome'],
                storageState: undefined,
            },
    {
      name: 'default',
      testDir: getEnvironmentConfig().testDirectory,
      testMatch: '**/*.test.ts',
      testIgnore: ['**/custom-page/**'],
      use: {
        // Use default storage state
        storageState: process.env.MS_AUTH_EMAIL
          ? getStorageStatePath(process.env.MS_AUTH_EMAIL!)
          : undefined,
      },
    },
  ],
});