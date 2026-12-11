import { test, expect } from '@playwright/test';

test.describe('EX05 - OTPLogin', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
  });
});
