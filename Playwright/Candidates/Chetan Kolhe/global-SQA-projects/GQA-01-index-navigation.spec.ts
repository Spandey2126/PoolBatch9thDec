import { test, expect } from '@playwright/test'

test('index-navigation', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/auto-complete/')
 await page.getByRole('link',{name:'AutoComplete'}).click();
const searchbox=page.locator('#search');
expect(searchbox).toBeVisible();
searchbox.fill('a');
page.locator('#ui-id-2').click();
expect(page.locator('#ui-id-2')).toHaveText('anders');
})