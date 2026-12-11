import { test, expect } from '@playwright/test';

test.describe('EX01 - WebInputs', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
     if (page.url().includes('google_vignette')) {
    await page.goBack();
     }
    await page.getByRole('link',{name: 'Try it out'}).nth(0).click();
 await page.getByRole('spinbutton',{name: 'Input: Number'}).fill('1');
 await page.locator('#input-text').fill('Chetan');
  await page.locator('#input-password').fill('kolhe');
  await page.locator('#input-date').click();
  let date = new Date() 
  const today = date.getDate();
 await page.locator(`text="${today}"`).click();
 await page.locator('#btn-display-inputs').click();
  });
});
