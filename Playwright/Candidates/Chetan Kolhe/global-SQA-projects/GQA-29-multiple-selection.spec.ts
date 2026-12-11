import { test, expect } from '@playwright/test'

test('multiple selection', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/select-elements/')

  // ===== TAB 1: Multiple Selection =====
  const frame1 = page.frameLocator('iframe[src*="default"]')

  await frame1.getByText('Item 1', { exact: true }).click()
  await frame1.getByText('Item 3', { exact: true }).click({ modifiers: ['Control'] })
  await frame1.getByText('Item 5', { exact: true }).click({ modifiers: ['Control'] })
  await expect(frame1.locator('li.ui-selected')).toHaveCount(3)
  await page.waitForTimeout(1000)

  // ===== TAB 2: Grid Selection =====
  await page.locator('li[id="Grid Selection"]').click()
  const frame2 = page.frameLocator('iframe[src*="display-grid"]')

  await frame2.getByText('2', { exact: true }).click()
  await frame2.getByText('6', { exact: true }).click({ modifiers: ['Control'] })
  await frame2.getByText('11', { exact: true }).click({ modifiers: ['Control'] })
  await expect(frame2.locator('li.ui-selected')).toHaveCount(3)
  await page.waitForTimeout(1000)

  // ===== TAB 3: Serialize =====
  await page.locator('li[id="Serialize"]').click()
  const frame3 = page.frameLocator('iframe[src*="serialize"]')

  await frame3.getByText('Item 4', { exact: true }).click()
  await expect(frame3.locator('#feedback')).toContainText('#4')
  await page.waitForTimeout(1000)
})