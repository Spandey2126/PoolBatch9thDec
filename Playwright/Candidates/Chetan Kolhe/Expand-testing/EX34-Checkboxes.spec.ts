import { test, expect } from '@playwright/test';

test.describe('EX34 - Checkboxes', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/checkbox-demo/')
const allCheckboxes = await page.locator('input[type="checkbox"]');
await expect(allCheckboxes.first()).not.toBeChecked();
await allCheckboxes.first().click();
console.log (await allCheckboxes.first().isChecked());
await page.waitForTimeout(2000);
await allCheckboxes.first().uncheck();
await page.waitForTimeout(3000);
  });
});
