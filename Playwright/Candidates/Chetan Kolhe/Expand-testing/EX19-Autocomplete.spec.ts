import { test, expect } from '@playwright/test';

test.describe('EX19 - Autocomplete', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/autocomplete');
    await expect(page.getByRole('heading', { name: 'Autocomplete page for Automation Testing Practice' })).toBeVisible();
    const country = page.getByPlaceholder('Country name');
    await country.pressSequentially('india', { delay: 200 });
    await page.waitForTimeout(3000);
    await page.getByText('India', { exact: true }).click();
    await expect(country).toHaveValue('India');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.waitForTimeout(3000);
  });

});
