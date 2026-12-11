import { test, expect } from '@playwright/test';

test.describe('EX38 - Dropdown', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/')
    await page.locator('[name=country]').selectOption('IN');
  });
});
