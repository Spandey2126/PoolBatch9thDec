import { test, expect } from '@playwright/test';

test('GQA-24 date-restrictions', async ({ page }) => {
  // TODO: Implement according to project statement
  await page.goto('https://www.globalsqa.com/demo-site/');
  await expect(page).toHaveURL(/globalsqa/);
});
