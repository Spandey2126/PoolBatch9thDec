import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Add and Remove Elements', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/add-remove-elements');
    await expect(page.getByRole('heading', { name: 'Add/Remove Elements page for Automation Testing Practice' })).toBeVisible();

    const deleteButtons = page.getByRole('button', { name: 'Delete' });

    // At the start there is no Delete button

    await expect(deleteButtons).toHaveCount(0);

    // Click Add Element - a Delete button appears

    await page.getByRole('button', { name: 'Add Element' }).click();
    await expect(deleteButtons).toHaveCount(1);
    await page.waitForTimeout(3000);

    // Add 2 more elements

    await page.getByRole('button', { name: 'Add Element' }).click();
    await page.getByRole('button', { name: 'Add Element' }).click();
    await expect(deleteButtons).toHaveCount(3);
    await page.waitForTimeout(3000);

    // Delete 1 element

    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(2);
    await page.waitForTimeout(3000);

    // Delete the rest

    await deleteButtons.first().click();
    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(0);
    await page.waitForTimeout(3000);
})