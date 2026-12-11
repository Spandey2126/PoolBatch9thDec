import { test, expect } from '@playwright/test'

test('Accordion-and-tabs', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/accordion-and-tabs/')

  const frame = page.frameLocator('iframe.demo-frame').first()

  const section1 = frame.getByRole('tab', { name: 'Section 1' })
  const section2 = frame.getByRole('tab', { name: 'Section 2' })
  const section3 = frame.getByRole('tab', { name: 'Section 3' })
  const section4 = frame.getByRole('tab', { name: 'Section 4' })

  await section2.click()
  await page.waitForTimeout(2000)

  await section3.click()
  await page.waitForTimeout(2000)

  await section4.click()
  await page.waitForTimeout(2000)

  await section1.click()
  await page.waitForTimeout(2000)
})