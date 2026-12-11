import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('My Browser Information', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/my-browser');
    await expect(page.getByRole('heading', { name: 'My Browser Information page for Automation Testing Practice' })).toBeVisible();

    // Show browser information

    await page.getByRole('button', { name: 'Show Browser Information' }).click();
    await expect(page.getByRole('button', { name: 'Hide Browser Information' })).toBeVisible();
    await page.waitForTimeout(3000);

    // Validate the table

    const info = page.locator('#browser-info');
    await expect(info).toContainText('User Agent');
    await expect(info).toContainText('Chrome');
    await expect(page.getByRole('row', { name: 'Cookies Enabled' })).toContainText('true');
    await expect(page.getByRole('row', { name: 'Platform' })).toBeVisible();

    // Hide browser information

    await page.getByRole('button', { name: 'Hide Browser Information' }).click();
    await expect(page.getByRole('button', { name: 'Show Browser Information' })).toBeVisible();
    await expect(page.getByText('User Agent')).toBeHidden();
    await page.waitForTimeout(3000);
})