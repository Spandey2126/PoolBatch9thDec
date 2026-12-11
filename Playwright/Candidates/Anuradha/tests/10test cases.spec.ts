import { test, expect } from '@playwright/test';

test('FUN-010 Logout', async ({ page }) => {

  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').fill('demo');
  await page.locator('input[value="Log In"]').click();

  await page.getByText('Log Out').click();

  await expect(page).toHaveURL(/index.htm/);
});