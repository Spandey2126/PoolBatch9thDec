
import { test, expect } from '@playwright/test'
import * as fs from 'fs'

test.use({ channel: 'chrome' })

test('File Download', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/download');
    await expect(page.getByRole('heading', { name: 'File Downloader page for Automation Testing Practice' })).toBeVisible();

    // Start waiting for the download BEFORE clicking

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('some-file.txt').click();
    const download = await downloadPromise;

    // Validate the file name

    expect(download.suggestedFilename()).toBe('some-file.txt');

    // Save the file in a folder and check it really exists

    await download.saveAs('downloads/some-file.txt');
    expect(fs.existsSync('downloads/some-file.txt')).toBeTruthy();
    await page.waitForTimeout(3000);
})