import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Dynamic Table - Chrome CPU matches yellow label', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/dynamic-table');
    await expect(page).toHaveURL('https://practice.expandtesting.com/dynamic-table');

    // Find the CPU column position (columns move on every reload)

    const headers = await page.getByRole('columnheader').allTextContents();
    const cpuIndex = headers.findIndex(h => h.trim() === 'CPU');
    console.log('CPU column index:', cpuIndex);

    // Get the CPU value from the Chrome row

    const chromeRow = page.getByRole('row').filter({ hasText: 'Chrome' });
    const cpuValue = (await chromeRow.getByRole('cell').nth(cpuIndex).textContent())?.trim();
    console.log('Chrome CPU in table:', cpuValue);

    // Compare with the yellow label

    const yellowLabel = page.locator('#chrome-cpu');
    await expect(yellowLabel).toContainText(`Chrome CPU: ${cpuValue}`);
    await page.waitForTimeout(3000);
})
