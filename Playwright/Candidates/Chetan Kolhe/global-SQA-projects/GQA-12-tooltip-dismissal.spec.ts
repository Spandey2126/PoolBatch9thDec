import { test, expect } from '@playwright/test';

test('GQA-12 tooltip-dismissal', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/');
  await expect(page).toHaveURL(/globalsqa/);
   page.getByRole('link', { name: 'ToolTip' }).click()
   const tool_tip= page.locator('.ui-corner-all').nth(1);
   tool_tip.hover();
   tool_tip.waitFor({state:'visible'});
    expect(await tool_tip.locator('alt').textContent()).toEqual('St. Stephen\'s Cathedral'); 
});
