import { test, expect } from '@playwright/test';

test.describe('EX06 - DynamicTable', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
  });
});
