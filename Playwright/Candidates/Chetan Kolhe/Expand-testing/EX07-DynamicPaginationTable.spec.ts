import { test, expect } from '@playwright/test';

test.describe('EX07 - DynamicPaginationTable', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
     if (page.url().includes('google_vignette')) {
    await page.goBack();
     }
    await page.getByRole('link',{name: 'Try it out'}).nth(6).click();
    await expect(page.locator('.pagination')).toBeVisible();
  });

});
