import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/') ;   
})
 test('Tabs', async ({page})=>
 {
await page.getByRole('link', { name: 'Tabs' }).click();
await page.getByRole('tab', { name: 'Re-Size Accordion' }).click();
await expect(page.locator('iframe').nth(3).contentFrame().getByRole('heading', { name: 'Resize the outer container:' }).textContent()).toEqual('Resize the outer container:');
});

 test('tool tip', async ({page})=>
 {
    page.getByRole('link', { name: 'ToolTip' }).click()
  
   const tool_tip= page.locator('.ui-corner-all').nth(1);
   tool_tip.hover();
   tool_tip.waitFor({state:'visible'});
    expect(await tool_tip.locator('alt').textContent()).toEqual('St. Stephen\'s Cathedral');    
 });

  test('Frames', async ({page})=>
 {
  await page.getByTitle('Frames').click();
  await page.getByRole('tab',{name:'iFrame'}).click();
  page.getByAltText('Selenium Online Training').click();
  expect(page.locator('.page_heading').getByText('Selenium 3.0 Training').textContent()).toEqual("Selenium 3.0 Training");
 });

 test('Dropdown menu', async ({ page }) =>
{
await page.getByRole('link',{name:'DropDown'}).click();
await page.locator('select').selectOption('IND');
});

 test('AutoComplete', async ({ page }) =>
{
await page.getByRole('link',{name:'AutoComplete'}).click();
const searchbox=page.locator('#search');
expect(searchbox).toBeVisible();
searchbox.fill('a');
page.locator('#ui-id-2').click();
expect(page.locator('#ui-id-2')).toHaveText('anders');
});

 test('SelectElements', async ({ page }) =>
{
await page.getByRole('link',{name:'SelectElements'}).click();
await expect(page.locator('#Multiple Selection')).toHaveText('Multiple Selection');
await page.locator('[class="ui-widget-content ui-selectee ui-selected"]').click();
expect(page.locator('[class="ui-widget-content ui-selectee ui-selected"]')).toHaveCSS('background','#F39814');

});

test('drag and drop', async ({ page }) =>
{
    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')

    const frame = page.locator('.ui-widget-content').nth(3);
    await frame.dragTo(page.locator('#trash'));

});