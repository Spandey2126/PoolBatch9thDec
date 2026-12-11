import { test, expect } from '@playwright/test'

const url = 'https://www.globalsqa.com/demo-site/accordion-and-tabs/'

test('Simple Accordion', async ({ page }) => {
  await page.goto(url)
  const frame = page.frameLocator('iframe[src*="collapsible"]')

  for (const n of [2, 3, 4, 1]) {
    await frame.getByRole('tab', { name: `Section ${n}` }).click()
    await page.waitForTimeout(1000)
  }
})

test('Re-Size Accordion', async ({ page }) => {
  await page.goto(url)
  await page.locator('li[id="Re-Size Accordion"]').click()
  const frame = page.frameLocator('iframe[src*="fillspace"]')

  for (const n of [2, 3, 4, 1]) {
    await frame.getByRole('tab', { name: `Section ${n}` }).click()
    await page.waitForTimeout(1000)
  }
})

test('Toggle Icons', async ({ page }) => {
  await page.goto(url)
  await page.locator('li[id="Toggle Icons"]').click()
  const frame = page.frameLocator('iframe[src*="custom-icons"]')

  for (const n of [2, 3, 4, 1]) {
    await frame.getByRole('tab', { name: `Section ${n}` }).click()
    await page.waitForTimeout(1000)
  }

  await frame.getByRole('button', { name: 'Toggle icons' }).click()
  await page.waitForTimeout(1000)
  await frame.getByRole('button', { name: 'Toggle icons' }).click()
  await page.waitForTimeout(1000)
})