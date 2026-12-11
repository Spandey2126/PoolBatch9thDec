import { test, expect } from '@playwright/test';

test.describe('EX13 - FormValidation', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
     if (page.url().includes('google_vignette')) {
    await page.goBack();
     }
      await page.getByRole('link',{name: 'Try it out'}).nth(9).click();
    await page.locator('#validationCustom01').click();
    await page.locator('#validationCustom05').click();
    let date= new Date();
    const today=date.getDate();
    await page.locator(`text="${today}"`).click();
    await page.locator('#validationCustom04').selectOption('cash on delivery ');
    await page.getByRole('button',{name: 'Register'}).click();
  });

});
