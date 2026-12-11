import { test, expect } from '@playwright/test'

const URL = 'https://www.globalsqa.com/angularJs-protractor/WebTable/'

test('WebTable search', async ({ page }) => {
  test.setTimeout(90_000)

  const response = await page.goto(URL, { waitUntil: 'domcontentloaded' })
  expect(response?.ok(), `Site returned HTTP ${response?.status()}`).toBe(true)

  const rows = page.locator('table tbody tr')
  const firstNameInput = page.getByPlaceholder('search for firstname')
  const globalInput = page.getByPlaceholder('global search')

  const search = async (input: typeof firstNameInput, text: string) => {
    await input.clear()
    await input.pressSequentially(text)
  }
  const columnTexts = async (col: number) =>
    (await rows.locator(`td:nth-child(${col})`).allTextContents()).map(t => t.trim().toLowerCase())

  // Table must show real data, not unrendered {{row[col]}}
  await expect(rows.first()).toBeVisible({ timeout: 15_000 })
  await expect(rows.first()).not.toContainText('{{')

  // Wait for the row count to stabilise before capturing the total
  let previous = -1
  await expect
    .poll(
      async () => {
        const current = await rows.count()
        const stable = current > 0 && current === previous
        previous = current
        return stable
      },
      { intervals: [300], timeout: 10_000 }
    )
    .toBe(true)
  const total = await rows.count()

  // Search terms come from the real data
  const firstName = (await rows.first().locator('td').nth(0).innerText()).trim()
  const lastName = (await rows.first().locator('td').nth(1).innerText()).trim()

  // Firstname search: fewer rows, and every first name matches
  await search(firstNameInput, firstName)
  await expect
    .poll(
      async () => {
        const names = await columnTexts(1)
        return (
          names.length > 0 &&
          names.length < total &&
          names.every(n => n.includes(firstName.toLowerCase()))
        )
      },
      { timeout: 10_000 }
    )
    .toBe(true)

  // No match: no rows
  await search(firstNameInput, 'zzzz')
  await expect(rows).toHaveCount(0, { timeout: 10_000 })

  // Clear: all rows come back
  await firstNameInput.clear()
  await expect(rows).toHaveCount(total, { timeout: 10_000 })

  // Global search: fewer rows, and every row contains the term
  await search(globalInput, lastName)
  await expect
    .poll(
      async () => {
        const texts = (await rows.allTextContents()).map(t => t.toLowerCase())
        return (
          texts.length > 0 &&
          texts.length < total &&
          texts.every(t => t.includes(lastName.toLowerCase()))
        )
      },
      { timeout: 10_000 }
    )
    .toBe(true)

  // Clear global search: all rows come back
  await globalInput.clear()
  await expect(rows).toHaveCount(total, { timeout: 10_000 })
})