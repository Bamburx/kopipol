import { defineConfig, devices } from '@playwright/test';


// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    //add unique id to each element for easier selectors
    testIdAttribute: 'data-pw',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on'
  },

  /* Configure projects for major browsers */
  projects: [
        { 
      name: 'setup-manager', 
      testMatch: /.*manager\.setup\.ts$/ 
    },

/*     { 
      name: 'setup-user',  
      testMatch: /user\.setup\.ts/ 
    }, */
    {
      name: 'chromium-manager',
      use: { 
        ...devices['Desktop Chrome'],
        storageState: 'tests/.auth/manager.json'
       },
       dependencies: ['setup-manager'],
       testMatch: /.*manager.*\.spec\.ts$/,
    },

    /* 
    {
      name: 'chromium-user',
      use: { 
        ...devices['Desktop Chrome'],
        storageState: 'tests/.auth/user.json'
       },
       dependencies: ['setup-user'],
       testMatch: /.*user.*\.spec\.ts/,
    },

    {
      name: 'firefox-user',
      use: { ...devices['Desktop Firefox'],
        storageState: 'tests/.auth/user.json'
       },
       dependencies: ['setup-user'],
       testMatch: /.*user.*\.spec\.ts/,
    },

    {
      name: 'webkit-user',
      use: { ...devices['Desktop Safari'],
        storageState: 'tests/.auth/user.json'
      },
      dependencies: ['setup-user'],
      testMatch: /.*user.*\.spec\.ts/,
    }, */


    
    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
