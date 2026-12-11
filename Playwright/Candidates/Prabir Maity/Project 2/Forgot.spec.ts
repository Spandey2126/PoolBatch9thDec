import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Forgot Password Flow', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/forgot-password');
    await expect(page.getByRole('heading', { name: 'Dummy Forgot Password form page for Automation Testing Practice' })).toBeVisible();

    // Enter email

    await page.getByLabel('E-mail').fill('test@example.com');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Retrieve password' }).click();

    // Validate password reset message

    await expect(page.getByRole('heading', { name: 'Password reset page for Automation Testing Practice' })).toBeVisible();
    await expect(page.getByText('An e-mail has been sent to you which explains how to reset your password.')).toBeVisible();
    await page.waitForTimeout(3000);
})