import { test, expect } from '@playwright/test'

test('Re-Size Accordion', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/accordion-and-tabs/')

  // Click the 2nd tab on the main page
  await page.locator('li[id="Re-Size Accordion"]').click()

  // Go inside the fillspace iframe
  const frame = page.frameLocator('iframe[src*="fillspace"]')

  const section1 = frame.getByRole('tab', { name: 'Section 1' })
  const section2 = frame.getByRole('tab', { name: 'Section 2' })
  const section3 = frame.getByRole('tab', { name: 'Section 3' })
  const section4 = frame.getByRole('tab', { name: 'Section 4' })

  await section2.click()
  await expect(section2).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(2000)

  await section3.click()
  await expect(section3).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(2000)

  await section4.click()
  await expect(section4).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(2000)

  await section1.click()
  await expect(section1).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(2000)
})