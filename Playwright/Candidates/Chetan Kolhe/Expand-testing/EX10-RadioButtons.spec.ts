import { test, expect } from '@playwright/test';

test.describe('EX10 - RadioButtons', () => {
  test('Scenario A', async ({ page }) => {
     await page.goto('https://practice.expandtesting.com/');
     await expect(page).toHaveTitle(/Automation Testing/i);
     if (page.url().includes('google_vignette')) {
    await page.goBack();
     }
     const src= page.locator('#column-a');
     const dest= page.locator('#column-b');
     src.dragTo(dest);
  });

});
