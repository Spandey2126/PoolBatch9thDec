import { test, expect } from '@playwright/test'

test('Toggle Icons', async ({ page }) => {
  // 1. Open the page
  await page.goto('https://www.globalsqa.com/demo-site/accordion-and-tabs/')

  // 2. Click the "Toggle Icons" tab
  await page.locator('li[id="Toggle Icons"]').click()

  // 3. Go inside the iframe of this tab
  const frame = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')

  // 4. Save each section in a name
  const section1 = frame.getByRole('tab', { name: 'Section 1' })
  const section2 = frame.getByRole('tab', { name: 'Section 2' })
  const section3 = frame.getByRole('tab', { name: 'Section 3' })
  const section4 = frame.getByRole('tab', { name: 'Section 4' })
  const toggleButton = frame.getByRole('button', { name: 'Toggle icons' })

  // 5. Click each section
  await section1.click()
  await expect(section1).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(2000)

  await section2.click()
  await expect(section2).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(2000)

  await section3.click()
  await expect(section3).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(2000)

  await section4.click()
  await expect(section4).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(2000)

  // 6. Click the "Toggle icons" button two times
  await toggleButton.click()
  await page.waitForTimeout(2000)

  await toggleButton.click()
  await page.waitForTimeout(2000)
})