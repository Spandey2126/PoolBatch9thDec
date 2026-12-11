import { test, expect } from '@playwright/test';

test.describe('EX16 - AddRemoveElements', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
     if (page.url().includes('google_vignette')) {
    await page.goBack();
     }
     await page.getByRole('link',{name: 'Try it out'}).nth(9).click();
    const deleteButtons = page.getByRole('button', { name: 'Delete' });
    await expect(deleteButtons).toHaveCount(0);
    await page.getByRole('button', { name: 'Add Element' }).click();
    await expect(deleteButtons).toHaveCount(1);
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Add Element' }).click();
    await page.getByRole('button', { name: 'Add Element' }).click();
    await expect(deleteButtons).toHaveCount(3);
    await page.waitForTimeout(3000);
    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(2);
    await page.waitForTimeout(3000);
    await deleteButtons.first().click();
    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(0);
    await page.waitForTimeout(3000);
  });
});
