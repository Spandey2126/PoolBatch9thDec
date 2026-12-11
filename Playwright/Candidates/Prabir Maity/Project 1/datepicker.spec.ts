import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('SearchFilter', async ({ page }) => {

    test.setTimeout(90000);

    const response = await page.goto('https://www.globalsqa.com/angularJs-protractor/SearchFilter/', { waitUntil: 'domcontentloaded' });
    expect(response?.ok(), `Site returned HTTP ${response?.status()}`).toBe(true);

    const rows = page.locator('table tbody tr');
    const payeeInput = page.getByPlaceholder('Payee Name');
    const accountSelect = page.getByLabel('Search By Account');
    const typeSelect = page.getByLabel('Search By Type');

    const column = async (col: number) =>
        (await rows.locator(`td:nth-child(${col})`).allTextContents()).map(t => t.trim());

    // The table must have real data, not {{ }}

    await expect(rows.first()).toBeVisible({ timeout: 15000 });
    await expect(rows.first()).not.toContainText('{{');
    await expect(rows).toHaveCount(5);
    await page.waitForTimeout(3000);

    // Payee filter

    await payeeInput.pressSequentially('Internet');
    await expect(rows).toHaveCount(2);
    expect(await column(4)).toEqual(['InternetBill', 'InternetBill']);
    await page.waitForTimeout(3000);

    // Payee filter, no match

    await payeeInput.clear();
    await payeeInput.pressSequentially('zzzz');
    await expect(rows).toHaveCount(0);
    await page.waitForTimeout(3000);

    // Clear it, all rows come back

    await payeeInput.clear();
    await expect(rows).toHaveCount(5);
    await page.waitForTimeout(3000);

    // Account filter

    await accountSelect.selectOption({ label: 'Cash' });
    await expect(rows).toHaveCount(3);
    expect((await column(2)).every(t => t === 'Cash')).toBe(true);
    await page.waitForTimeout(3000);

    // Account + Type combined

    await typeSelect.selectOption({ label: 'INCOME' });
    await expect(rows).toHaveCount(0);
    await page.waitForTimeout(3000);

    // Switch account: Bank Savings + INCOME gives Salary

    await accountSelect.selectOption({ label: 'Bank Savings' });
    await expect(rows).toHaveCount(1);
    expect(await column(4)).toEqual(['Salary']);
    expect(await