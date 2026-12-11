import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';

test('uses HTTPS and does not expose password fields on the public home page', async ({ page }) => {
  const home = new HomePage(page);
  await home.open('/');
  expect(page.url().startsWith('https://')).toBeTruthy();
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
});
