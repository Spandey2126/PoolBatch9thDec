import { test, expect } from '@playwright/test';

test.describe('EX14 - FileUpload', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
    if (page.url().includes('google_vignette')) {
    await page.goBack();
    }
    await page.getByRole('link',{name: 'Try it out'}).nth(13).click();
  await page.locator('#fileInput').setInputFiles('test-data\How to register for Microsoft Certification 2 1.pdf');
  await page.locator('#fileSubmit').click();
  });
});
