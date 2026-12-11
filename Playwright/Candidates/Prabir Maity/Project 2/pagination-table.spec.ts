import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Dynamic Pagination Table', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/dynamic-pagination-table');
    await expect(page.getByRole('heading', { name: 'Dynamic pagination Table page for Automation Testing Practice' })).toBeVisible();

    // Show only 5 entries

    await page.getByLabel('Show').selectOption('5');
    await expect(page.locator('#example tbody tr')).toHaveCount(5);
    await expect(page.getByText('Showing 1 to 5 of 10 entries')).toBeVisible();
    await page.waitForTimeout(3000);

    // Go to next page

    await page.getByRole('link', { name: 'Next' }).click();
    await expect(page.getByText('Jane Smith')).toBeVisible();
    await expect(page.getByText('Showing 6 to 10 of 10 entries')).toBeVisible();
    await page.waitForTimeout(3000);

    // Search a student

    await page.getByLabel('Search').fill('Olivia');
    await expect(page.locator('#example tbody tr')).toHaveCount(1);
    await expect(page.getByText('Olivia Wilson')).toBeVisible();
    await page.waitForTimeout(3000);
})