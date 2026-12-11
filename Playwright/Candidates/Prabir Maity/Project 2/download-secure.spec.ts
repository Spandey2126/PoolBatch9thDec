import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

// The browser "Sign in" popup is HTTP Basic Auth.
// Playwright cannot click that popup, so we give the username and password here.
// Replace these two values with the ones you used to sign in.
test.use({
    httpCredentials: {
        username: 'Admin',
        password: 'Admin',
    },
})

test('Validate File Downloader page', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/download-secure');

    // Validate URL and heading

    await expect(page).toHaveURL('https://practice.expandtesting.com/download-secure');
    await expect(page.getByRole('heading', { name: 'File Downloader page for Automation Testing Practice' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();

    // Validate texts

    await expect(page.getByText('A file download page that can be used by QA, SDET, and developers')).toBeVisible();
    await expect(page.getByText('This page may contain files uploaded by users with potential security risks.')).toBeVisible();
    await expect(page.getByText('the following files are secure and will always be available and not deleted')).toBeVisible();
    await page.waitForTimeout(3000);

    // Validate the 5 secure files (in the list and as download links)

    const secureFiles = ['cdct.jpg', 'some-file.json', 'some-file.txt', 'wdio.png', 'xpath-css.png'];

    for (const file of secureFiles) {
        await expect(page.getByRole('listitem').filter({ hasText: file })).toBeVisible();
        await expect(page.getByTestId(file)).toBeVisible();
    }
    await page.waitForTimeout(3000);
})