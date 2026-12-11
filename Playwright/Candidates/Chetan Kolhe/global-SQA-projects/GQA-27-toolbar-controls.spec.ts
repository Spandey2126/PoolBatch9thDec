import { test, expect } from '@playwright/test'

const url = 'https://www.globalsqa.com/demo-site/toolbar/'

// ===== TAB 1: Toolbar =====
test('Toolbar', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  const frame = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')

  // Bold, Italic, Underline buttons
  await frame.locator('#bold').click()
  await page.waitForTimeout(500)
  await frame.locator('#italic').click()
  await page.waitForTimeout(500)
  await frame.locator('#underline').click()
  await page.waitForTimeout(500)

  // Undo and Redo
  await frame.locator('#undo').click()
  await page.waitForTimeout(500)
  await frame.locator('#redo').click()
  await page.waitForTimeout(500)

  // Zoom dropdown: open it, then pick 75%
  await frame.locator('#zoom-button').click()
  await page.waitForTimeout(500)
  await frame.getByRole('option', { name: '75%' }).click()
  await expect(frame.locator('#zoom-button .ui-selectmenu-text')).toHaveText('75%')
  await page.waitForTimeout(500)

  // Font dropdown: open it and check it opened
  await frame.locator('#fontname-button').click()
  await expect(frame.locator('#fontname-button')).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(500)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)

  // Size dropdown: open it and check it opened
  await frame.locator('#fontsize-button').click()
  await expect(frame.locator('#fontsize-button')).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(500)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
})

// ===== TAB 2: SplitButton =====
test('SplitButton', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  await page.locator('li[id="SplitButton"]').click()
  await page.waitForTimeout(500)

  const frame = page.frameLocator('iframe[src*="splitbutton"]')

  // Click the main button
  await frame.getByRole('button', { name: 'Run last option' }).click()
  await page.waitForTimeout(500)

  // Open the dropdown arrow and pick Save
  await frame.locator('.ui-selectmenu-button').click()
  await page.waitForTimeout(500)
  await frame.getByRole('option', { name: 'Save' }).click()
  await page.waitForTimeout(500)

  // The output list should show something
  await expect(frame.locator('ul.output li').first()).toBeVisible()
  await page.waitForTimeout(500)

  // Open the dropdown again and pick Delete
  await frame.locator('.ui-selectmenu-button').click()
  await page.waitForTimeout(500)
  await frame.getByRole('option', { name: 'Delete' }).click()
  await page.waitForTimeout(500)
})