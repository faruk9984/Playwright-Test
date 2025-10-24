const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    fullyParallel: true,
    /* Fail the build on CI if you accidentally left test.only in the source code. */
    forbidOnly: !!process.env.CI,
    /* Retry on CI only */
    retries: process.env.CI ? 2 : 0,
    /* Opt out of parallel tests on CI. */
    workers: process.env.CI ? undefined : undefined,
    reporter: [['html', { open: 'never' }]],
    use: {
        // baseURL: 'https://example.com',
        trace: 'on-first-retry',
        video: 'retain-on-failure',
        screenshot: 'only-on-failure',
    },
    projects: [
        { name: 'setup', testMatch: /.*\.setup\.js/ },
        {
            name: 'Chromium',
            // grep: /@cart/,
            grep: /@smoke/,
            use: {
                ...devices['Desktop Chrome'],
                // storageState: 'playwright/.auth/user.json',
            },
            dependencies: ['setup'],
        },


        {
            name: 'Firefox',
            grep: /@ecom/,
            use: { ...devices['Desktop Firefox'] },
        },

        // {
        //   name: 'WebKit',
        //   grep: /@smoketest/,
        //   use: { ...devices['Desktop Safari'] },
        // },

        // {
        //     name: 'Microsoft Edge',
        //     grep: /@ui/,
        //     use: { ...devices['Desktop Edge'], channel: 'msedge' },
        // },
    ],
});
