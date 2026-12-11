import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('OTP Login Flow', async ({ page }) => {

    const email = 'practice@expandtesting.com';
    const otp = '214365';

    await page.goto('https://practice.expandtesting.com/otp-login');
    await expect(page.getByRole('heading', { name: 'OTP Login page for Automation Testing Practice' })).toBeVisible();

    // Send OTP

    await page.getByLabel('Your Email Address').fill('practice@expandtesting.com');
    await page.getByRole('button', { name: 'Send OTP Code' }).click();

    // Validate OTP Verification page

    await expect(page).toHaveURL('https://practice.expandtesting.com/otp-login');
    await expect(page.getByRole('heading', { name: 'OTP Verification' })).toBeVisible();
    await expect(page.getByText('sent an OTP code to your email')).toBeVisible();
    await page.waitForTimeout(3000);

    // Verify OTP

    await page.getByPlaceholder('Enter OTP code').fill('214365');
    await page.getByRole('button', { name: 'Verify OTP Code' }).click();

    // Validate Login

    await expect(page).toHaveURL('https://practice.expandtesting.com/secure');
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    await expect(page.getByText('Hi, Guest!')).toBeVisible();
    await page.waitForTimeout(3000);

    // Logout

    await page.getByRole('link', { name: 'Logout' }).click();
    await page.waitForTimeout(3000);
})