import { test, expect } from '@playwright/test';

test.describe('EX18 - NotificationMessage', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
  });

  test('Scenario B', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page.locator('body')).toBeVisible();
  });
});
