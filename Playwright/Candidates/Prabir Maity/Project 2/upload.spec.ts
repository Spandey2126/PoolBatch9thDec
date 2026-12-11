import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('File Upload', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/upload');
    await expect(page.getByRole('heading', { name: 'File Uploader page for Automation Testing Practice' })).toBeVisible();
    await expect(page.getByText('Only a file less than 500KB will be accepted.')).toBeVisible();

    // Choose a file (small file made inside the test, no real file needed)

    await page.getByTestId('file-input').setInputFiles({
        name: 'hello.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('Hello Playwright'),
    });
    await page.waitForTimeout(3000);

    // Upload

    await page.getByTestId('file-submit').click();

    // Validate upload

    await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
    await expect(page.getByText('hello.txt')).toBeVisible();   // site adds a number before the name
    await page.waitForTimeout(3000);
})