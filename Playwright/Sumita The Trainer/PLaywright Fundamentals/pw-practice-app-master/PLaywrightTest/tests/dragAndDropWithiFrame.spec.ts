import {expect, test} from '@playwright/test'
test('drag and drop with iFrame', async ({ page }) =>
{
    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')
    //const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
    const frameHeader = page.getByRole('tab', {name: "Photo Manager"})
    await expect(frameHeader).toBeVisible()
    await frameHeader.locator('li', {hasText:"High Tatras 2"}).dragTo(frameHeader.locator('#trash'))
    await expect(frameHeader.locator('#trash li h4')).toHaveText('["High Tatras 2"]')
// more precise control

await frameHeader.locator('li', {hasText:"High Tatras 4"}).hover()
await page.mouse.down()
await frameHeader.locator('#trash').hover()
await page.mouse.up()
await expect(frameHeader.locator('#trash li h4')).toHaveText('["High Tatras 2","High Tatras 4"]')
})