import { test, expect } from '@playwright/test';

test('GQA-39 same-tab-navigation', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/');
  await expect(page).toHaveURL(/globalsqa/);

await page.getByRole('link', { name: 'Tabs' }).click();
await page.getByRole('tab', { name: 'Re-Size Accordion' }).click();
await expect(page.locator('iframe').nth(3).contentFrame().getByRole('heading', { name: 'Resize the outer container:' }).textContent()).toEqual('Resize the outer container:');
});
