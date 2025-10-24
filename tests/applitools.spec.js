/*


import { test, expect } from '@playwright/test';
import { Eyes, Target } from '@applitools/eyes-playwright';

test('Applitools visual test - Homepage', async ({ page }) => {
  // Applitools Eyes instance create
  const eyes = new Eyes();

  // Open Eyes session
  await eyes.open(page, 'Toffee Web App', 'Homepage Visual Test', {
    width: 1200,
    height: 800,
  });

  // Navigate to your site
  await page.goto('https://stage.toffeelive.com/en');

  // Take visual snapshot
  await eyes.check('Home Page Snapshot', Target.window().fully());

  // Close Eyes session (uploads to Applitools dashboard)
  await eyes.close();
});


*/