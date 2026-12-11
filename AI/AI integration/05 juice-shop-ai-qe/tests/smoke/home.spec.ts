import { test, expect } from '@playwright/test';
import { requireSafeTarget } from '../../src/utils/env';

test('home page loads and shows application shell', async ({ page, baseURL }) => {
  requireSafeTarget(baseURL!);
  await page.goto('/#/');
  await expect(page).toHaveTitle(/OWASP Juice Shop/i);
  await expect(page.locator('body')).toContainText(/Juice Shop/i);
});
