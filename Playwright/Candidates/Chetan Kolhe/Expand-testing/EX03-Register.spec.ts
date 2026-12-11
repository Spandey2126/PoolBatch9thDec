import { test, expect } from '@playwright/test';

test.describe('EX03 - Register', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
    if (page.url().includes('google_vignette')) {
    await page.goBack();
}
    await page.getByRole('link',{name: 'Try it out'}).nth(2).click();
    await page.locator('#username').fill('Chetan');
    await page.locator('#password').fill('Pass@123');
await page.locator('#confirmPassword').fill('Pass@123');
await page.getByRole('button',{name:'Register'}).click();
  });

});
