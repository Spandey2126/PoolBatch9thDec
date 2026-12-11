import { test, expect } from '@playwright/test';

test('GQA-10 local-upload', async ({ page }) => {
  // TODO: Implement according to project statement
  await page.goto('https://www.globalsqa.com/demo-site/');
  await expect(page).toHaveURL(/globalsqa/);
});
