import { test, expect } from '@playwright/test';

test.describe('EX08 - Locators', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
     if (page.url().includes('google_vignette')) {
    await page.goBack();
     }
     await page.getByRole('link',{name: 'Try it out'}).nth(8).click();
await page.getByRole('button',{name:'Add Item'}).click();
await page.getByText('Software Testing Tools').click();
await page.getByLabel('Choose a country').click();
await page.getByLabel('Choose a country').click();
await page.getByPlaceholder('Search the site').click();
await page.getByAltText('User avatar').click();
await page.getByTitle('Settings panel').click();
await page.locator('//ul[contains(@class,\'list-group legacy-list\')]/li[1]').click();
  });
});
