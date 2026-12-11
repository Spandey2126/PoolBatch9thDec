import { test, expect } from '@playwright/test'

// Taller window, so the lists are inside the visible area
test.use({ viewport: { width: 1280, height: 1100 } })

const url = 'https://www.globalsqa.com/demo-site/sorting/'

// Drag helper: scroll, pick up, move, wiggle over the target, drop
async function drag(page, from, to, offsetY = null) {
  await from.scrollIntoViewIfNeeded()
  await to.scrollIntoViewIfNeeded()

  const a = await from.boundingBox()
  const b = await to.boundingBox()

  const startX = a!.x + a!.width / 2
  const startY = a!.y + a!.height / 2
  const endX = b!.x + b!.width / 2
  const endY = offsetY !== null ? b!.y + offsetY : b!.y + b!.height / 2

  await page.mouse.move(startX, startY)
  await page.mouse.down()
  await page.mouse.move(startX + 15, startY + 15, { steps: 5 })   // start the drag
  await page.mouse.move(endX, endY, { steps: 30 })                // go to target

  // wiggle over the target, so the list sees the mouse moving inside it
  for (let i = 0; i < 6; i++) {
    await page.mouse.move(endX + (i % 2 ? 4 : -4), endY + i * 2, { steps: 3 })
    await page.waitForTimeout(100)
  }

  await page.waitForTimeout(500)   // hover
  await page.mouse.up()
  await page.waitForTimeout(500)   // see the result
}

// ===== TAB 1: Portlets =====
test('Portlets', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  const frame = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')

  // Click the minus icon of every box: hide, then show
  for (const name of ['Feeds', 'Shopping', 'Links', 'News', 'Images']) {
    const box = frame.locator('.portlet').filter({ hasText: name })

    await box.locator('.portlet-toggle').click()
    await expect(box.locator('.portlet-content')).toBeHidden()
    await page.waitForTimeout(500)

    await box.locator('.portlet-toggle').click()
    await expect(box.locator('.portlet-content')).toBeVisible()
    await page.waitForTimeout(500)
  }

  // Drag Shopping to the Feeds place
  await drag(
    page,
    frame.locator('.portlet-header', { hasText: 'Shopping' }),
    frame.locator('.portlet-header', { hasText: 'Feeds' })
  )
})

// ===== TAB 2: Multiple Lists =====
test('Multiple Lists', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  await page.locator('li[id="Multiple Lists"]').click()
  await page.waitForTimeout(500)

  const frame = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')

  const list1 = frame.locator('#sortable1 li')
  const list2 = frame.locator('#sortable2 li')

  // Try 1: mouse drag with wiggle, drop in the middle of the 2nd right item
  await drag(page, list1.first(), list2.nth(1))

  // Try 2 (only if try 1 did not move it): Playwright dragTo
  if ((await list1.count()) === 5) {
    await list1.first().dragTo(list2.nth(1))
    await page.waitForTimeout(500)
  }

  // Left list loses 1 item, right list gains 1 item
  await expect(list1).toHaveCount(4)
  await expect(list2).toHaveCount(6)
  await page.waitForTimeout(500)
})

// ===== TAB 3: Simple List =====
test('Simple List', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  await page.locator('li[id="Simple List"]').click()
  await page.waitForTimeout(500)

  const frame = page.locator('.resp-tab-content-active').frameLocator('iframe.demo-frame')
  const items = frame.locator('#sortable li')

  // Drag Item 1 down to the position of Item 4
  await drag(page, items.nth(0), items.nth(3))

  await expect(items.nth(0)).not.toContainText('Item 1')
  await page.waitForTimeout(500)
})

// ===== TAB 4: Grid Sorting =====
test('Grid Sorting', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  await page.locator('li[id="Grid Sorting"]').click()
  await page.waitForTimeout(500)

  const frame = page.frameLocator('iframe[src*="display-grid"]')
  const items = frame.locator('#sortable li')

  // Drag the last number to the first place
  await drag(page, items.last(), items.first())

  await expect(items.first()).toHaveText('12')
  await page.waitForTimeout(500)
})