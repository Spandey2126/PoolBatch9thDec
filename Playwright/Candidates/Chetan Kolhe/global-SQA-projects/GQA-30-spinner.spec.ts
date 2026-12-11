import { test, expect } from '@playwright/test'

const url = 'https://www.globalsqa.com/demo-site/spinner/'

// ===== TAB 1: Currency =====
test('Spinner Currency', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  const frame = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')

  const amount = frame.locator('input.ui-spinner-input')
  const currency = frame.locator('#currency')

  // Increase the amount 3 times with the keyboard
  await amount.focus()
  for (let i = 0; i < 3; i++) {
    await amount.press('ArrowUp')
    await page.waitForTimeout(500)
  }

  // Decrease the amount 1 time
  await amount.press('ArrowDown')
  await page.waitForTimeout(500)

  // Select each currency
  await currency.selectOption({ label: 'US $' })
  await expect(currency).toHaveValue('en-US')
  await page.waitForTimeout(500)

  await currency.selectOption({ label: 'YEN ¥' })
  await expect(currency).toHaveValue('ja-JP')
  await page.waitForTimeout(500)

  await currency.selectOption({ value: 'de-DE' })
  await expect(currency).toHaveValue('de-DE')
  await page.waitForTimeout(5000)
})

// ===== TAB 2: Simple Spinner =====
test('Simple Spinner', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  await page.locator('li[id="Simple Spinner"]').click()
  await page.waitForTimeout(500)

  const frame = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')

  const spinner = frame.locator('#spinner')

  // Set value to 5
  await frame.locator('#setvalue').click()
  await expect(spinner).toHaveValue('5')
  await page.waitForTimeout(500)

  // Increase and decrease with the keyboard
  await spinner.focus()
  await spinner.press('ArrowUp')
  await expect(spinner).toHaveValue('6')
  await page.waitForTimeout(500)

  await spinner.press('ArrowDown')
  await expect(spinner).toHaveValue('5')
  await page.waitForTimeout(500)

  // Get value button
  await frame.locator('#getvalue').click()
  await page.waitForTimeout(500)

  // Toggle disable / enable
  await frame.locator('#disable').click()
  await expect(spinner).toBeDisabled()
  await page.waitForTimeout(500)

  await frame.locator('#disable').click()
  await expect(spinner).toBeEnabled()
  await page.waitForTimeout(500)

  // Toggle widget (destroy / create)
  await frame.locator('#destroy').click()
  await page.waitForTimeout(500)

  await frame.locator('#destroy').click()
  await page.waitForTimeout(500)
})