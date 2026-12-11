import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Challenging DOM', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/challenging-dom');
    await expect(page.getByRole('heading', { name: 'Challenging DOM page for Automation Testing Practice' })).toBeVisible();

    // Check the 3 buttons

    const buttons = page.locator('.large-2.columns a');
    await expect(buttons).toHaveCount(3);
    await expect(buttons.nth(0)).toHaveText('foo');
    await expect(buttons.nth(2)).toHaveText('baz');
    await page.waitForTimeout(3000);

    // Click the first button, labels change after each click

    const labelBefore = await buttons.nth(0).textContent();
    await buttons.nth(0).click();
    await expect(buttons).toHaveCount(3);
    await expect(buttons.nth(0)).not.toHaveText(labelBefore!);
    await page.waitForTimeout(3000);

    // Check the table

    await expect(page.locator('table.table-bordered thead th')).toHaveCount(7);
    await expect(page.locator('table.table-bordered tbody tr')).toHaveCount(10);
    await expect(page.getByRole('cell', { name: 'Iuvaret0' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Phaedrum9' })).toBeVisible();
    await page.waitForTimeout(3000);

    // Edit and Delete links on row 8

    const row = page.getByRole('row', { name: /Iuvaret7/ });
    await row.locator('a.btn-primary').click();
    await expect(page).toHaveURL(/#edit/);
    await row.locator('a.btn-danger').click();
    await expect(page).toHaveURL(/#delete/);
    await page.waitForTimeout(3000);

    // Check the canvas answer changes after a click

    const canvas = page.locator('#canvas');
    await expect(canvas).toBeVisible();
    await expect(canvas).toHaveAttribute('width', '500');
    await expect(canvas).toHaveAttribute('height', '150');

    const before = await canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
    await buttons.nth(0).click();
    const after = await canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
    expect(after).not.toEqual(before);
    await page.waitForTimeout(3000);
})