import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Scrollable table', async ({ page }) => {

    test.setTimeout(90000);

    const response = await page.goto('https://www.globalsqa.com/angularJs-protractor/Scrollable/', { waitUntil: 'domcontentloaded' });
    expect(response?.ok(), `Site returned HTTP ${response?.status()}`).toBe(true);

    const rows = page.locator('table tbody tr');
    const firstNameInput = page.getByPlaceholder('search for firstname');
    const globalInput = page.getByPlaceholder('global search');
    const container = page.locator('.table-container');

    // The table must have real data, not {{ }}

    await expect(rows.first()).toBeVisible({ timeout: 15000 });
    await expect(rows.first()).not.toContainText('{{');

    let previous = -1;
    await expect.poll(async () => {
        const current = await rows.count();
        const stable = current > 0 && current === previous;
        previous = current;
        return stable;
    }, { intervals: [300], timeout: 10000 }).toBe(true);

    const total = await rows.count();
    const firstName = (await rows.first().locator('td').nth(0).innerText()).trim();
    const lastName = (await rows.first().locator('td').nth(1).innerText()).trim();
    await page.waitForTimeout(3000);

    // Scroll to the bottom, more rows must load

    await container.evaluate(el => { el.scrollTop = el.scrollHeight; });
    await expect.poll(() => rows.count(), { timeout: 15000 }).toBeGreaterThan(total);
    await page.waitForTimeout(3000);

    // Back to the top

    await container.evaluate(el => { el.scrollTop = 0; });
    await page.waitForTimeout(3000);

    // Search by firstname, every first name must match

    await firstNameInput.pressSequentially(firstName);
    await expect.poll(async () => {
        const names = await rows.locator('td:nth-child(1)').allTextContents();
        return names.length > 0 && names.every(n => n.trim().toLowerCase() === firstName.toLowerCase());
    }, { timeout: 10000 }).toBe(true);
    await page.waitForTimeout(3000);

    // Search with no match, no rows

    await firstNameInput.clear();
    await firstNameInput.pressSequentially('zzzz');
    await expect(rows).toHaveCount(0, { timeout: 10000 });
    await page.waitForTimeout(3000);

    // Clear it, rows come back

    await firstNameInput.clear();
    await expect.poll(() => rows.count(), { timeout: 10000 }).toBeGreaterThanOrEqual(total);
    await page.waitForTimeout(3000);

    // Global search, every row must contain the last name

    await globalInput.pressSequentially(lastName);
    await expect.poll(async () => {
        const texts = await rows.allTextContents();
        return texts.length > 0 && texts.every(t => t.toLowerCase().includes(lastName.toLowerCase()));
    }, { timeout: 10000 }).toBe(true);
    await page.waitForTimeout(3000);

    // Clear the global search, rows come back

    await globalInput.clear();
    await expect.poll(() => rows.count(), { timeout: 10000 }).toBeGreaterThanOrEqual(total);
    await page.waitForTimeout(3000);
})