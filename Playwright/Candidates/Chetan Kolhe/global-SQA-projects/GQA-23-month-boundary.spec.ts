import { test, expect } from '@playwright/test';

test('GQA-23 month-boundary', async ({ page }) => {
  // TODO: Implement according to project statement
  await page.goto('https://www.globalsqa.com/demo-site/');
  await expect(page).toHaveURL(/globalsqa/);
});
