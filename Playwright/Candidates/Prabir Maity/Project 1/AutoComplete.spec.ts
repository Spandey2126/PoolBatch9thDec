import { test, expect } from '@playwright/test'

test('Auto Complete', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/auto-complete/')

  // ===== TAB 1: Categories =====
  const frame1 = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')

  await frame1.locator('#search').fill('a')
  await page.waitForTimeout(2000)
  await frame1.locator('.ui-autocomplete li').first().click()
  await page.waitForTimeout(2000)

  // ===== TAB 2: ComboBox =====
  await page.locator('li[id="ComboBox"]').click()
  const frame2 = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')

  await frame2.locator('.custom-combobox-input').fill('Java')
  await page.waitForTimeout(2000)
  await frame2.locator('.ui-autocomplete li').first().click()
  await expect(frame2.locator('.custom-combobox-input')).not.toHaveValue('')
  await page.waitForTimeout(2000)

  await frame2.getByRole('button', { name: 'Show underlying select' }).click()
  await page.waitForTimeout(2000)
})