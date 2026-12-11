import { test, expect } from '@playwright/test'

test('Frames and Windows content', async ({ page, context }) => {
  await page.goto('https://www.globalsqa.com/demo-site/frames-and-windows/')

  // ===== TAB 1: Open New Tab =====
  const [newTab] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('.resp-tab-content-active a:has-text("Click Here")').click(),
  ])
  await newTab.waitForLoadState()
  console.log('New tab title:', await newTab.title())
  await page.waitForTimeout(2000)
  await newTab.close()

  // ===== TAB 2: Open New Window =====
  await page.locator('li[id="Open New Window"]').click()

  const [newWindow] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('.resp-tab-content-active a:has-text("Click Here")').click(),
  ])
  await newWindow.waitForLoadState()
  console.log('New window title:', await newWindow.title())
  await page.waitForTimeout(2000)
  await newWindow.close()

  // ===== TAB 3: iFrame =====
  await page.locator('li[id="iFrame"]').click()

  const frame = page.frameLocator('iframe[name="globalSqa"]')
  await expect(frame.getByRole('heading', { name: 'Trainings' })).toBeVisible()
  await page.waitForTimeout(5000)
})