import { test, expect } from '@playwright/test';

test('GQA-28 single-selectable-item', async ({ page }) => {
  await page.getByRole('link',{name:'SelectElements'}).click();
await expect(page.locator('#Multiple Selection')).toHaveText('Multiple Selection');
await page.locator('[class="ui-widget-content ui-selectee ui-selected"]').click();
expect(page.locator('[class="ui-widget-content ui-selectee ui-selected"]')).toHaveCSS('background','#F39814');

});
