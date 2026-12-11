import { test, expect } from '@playwright/test';

test.describe('EX09 - MyBrowser', () => {
  test('Scenario A', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/accordion-and-tabs/')
  await page.locator('li[id="Toggle Icons"]').click()
  const frame = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')
  const section1 = frame.getByRole('tab', { name: 'Section 1' })
  const section2 = frame.getByRole('tab', { name: 'Section 2' })
  const section3 = frame.getByRole('tab', { name: 'Section 3' })
  const section4 = frame.getByRole('tab', { name: 'Section 4' })
  const toggleButton = frame.getByRole('button', { name: 'Toggle icons' })
  await section1.click()
  await expect(section1).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(3000)
  await section2.click()
  await expect(section2).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(3000)
  await section3.click()
  await expect(section3).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(3000)
  await section4.click()
  await expect(section4).toHaveAttribute('aria-expanded', 'true')
  await page.waitForTimeout(3000)
  await toggleButton.click()
  await page.waitForTimeout(3000)
  await toggleButton.click()
  await page.waitForTimeout(3000)
  });

});
