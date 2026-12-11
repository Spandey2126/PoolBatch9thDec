import { test, expect } from '@playwright/test';

test('GQA-02 example-coverage', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/');
  await expect(page).toHaveURL(/globalsqa/);
});
