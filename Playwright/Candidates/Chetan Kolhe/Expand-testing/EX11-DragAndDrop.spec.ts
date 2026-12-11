import { test, expect } from '@playwright/test';

test.describe('EX11 - DragAndDrop', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
  });

  test('Scenario B', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page.locator('body')).toBeVisible();
  });
});
