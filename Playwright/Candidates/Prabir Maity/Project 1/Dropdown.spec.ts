import { test, expect } from '@playwright/test'

test('Select India', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/select-dropdown-menu/')

  const dropdown = page.locator('select')

  await dropdown.selectOption({ label: 'India' })
  await expect(dropdown).toHaveValue('IND')

  await page.waitForTimeout(3000)
})