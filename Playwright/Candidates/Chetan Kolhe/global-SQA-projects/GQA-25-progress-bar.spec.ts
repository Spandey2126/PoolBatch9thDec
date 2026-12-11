import { test, expect } from '@playwright/test'
test('Progress Bar', async ({ page }) => {
    await page.goto('https://globalsqa.com/demo-site/progress-bar/');
    await expect(page.getByRole('tab', { name: 'Download Manager' })).toBeVisible();
    const download = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(download.getByRole('button', { name: 'Start Download' })).toBeVisible();
    await expect(download.getByText('Download dialog progressbar demo.')).toBeVisible();
    await page.waitForTimeout(3000);
    await download.getByRole('button', { name: 'Start Download' }).click();
    await expect(download.getByRole('button', { name: 'Downloading...' })).toBeDisabled();
    await expect(download.getByRole('dialog')).toBeVisible();
    await expect(download.getByText('File Download')).toBeVisible();
    await page.waitForTimeout(3000);
    await expect(download.getByText('Complete!')).toBeVisible({ timeout: 30000 });
    await page.waitForTimeout(3000);
    await download.getByRole('button', { name: 'Close' }).click();
    await expect(download.getByRole('dialog')).toBeHidden();
    await page.waitForTimeout(3000);
    await page.getByRole('tab', { name: 'Random Progress Bar' }).click();
    const random = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    const bar = random.getByRole('progressbar');
    await expect(bar).toBeVisible();
    await expect(bar).toHaveClass(/ui-progressbar-indeterminate/);
    await page.waitForTimeout(3000);
    await random.getByRole('button', { name: 'Random Value - Determinate' }).click();
    await expect(bar).not.toHaveClass(/ui-progressbar-indeterminate/);
    await expect(bar).toHaveAttribute('aria-valuenow', /\d+/);
    await page.waitForTimeout(3000);
    await random.getByRole('button', { name: 'Random Color' }).click();
    await expect(bar).toBeVisible();
    await page.waitForTimeout(3000);
    await random.getByRole('button', { name: 'Indeterminate' }).click();
    await expect(bar).toHaveClass(/ui-progressbar-indeterminate/);
    await page.waitForTimeout(3000);
})