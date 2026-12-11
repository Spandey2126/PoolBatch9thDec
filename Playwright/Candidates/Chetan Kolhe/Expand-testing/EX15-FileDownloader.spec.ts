import { test, expect } from '@playwright/test';

test.describe('EX15 - FileDownloader', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
     if (page.url().includes('google_vignette')) {
    await page.goBack();
    }
    await page.getByRole('link',{name: 'Try it out'}).nth(14).click();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link',{name: '1793627053034_abc.txt'}).click();
    const download = await downloadPromise;
    await download.saveAs('test-data' + download.suggestedFilename());
  });
   
});
