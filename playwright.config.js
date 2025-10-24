const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    fullyParallel: true,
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
            use: {
                ...devices['Desktop Chrome'],
                // storageState: 'playwright/.auth/user.json',
            },
            dependencies: ['setup'],
        },


        // {
        //   name: 'Firefox',
        //   use: { ...devices['Desktop Firefox'] },
        // },
        // {
        //   name: 'WebKit',
        //   use: { ...devices['Desktop Safari'] },
        // },
    ],
});
