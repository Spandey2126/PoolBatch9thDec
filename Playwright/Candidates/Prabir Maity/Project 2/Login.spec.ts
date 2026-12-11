import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Login Flow', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/login');
    await expect(page.getByRole('heading', { name: 'Test Login page for Automation Testing Practice' })).toBeVisible();

    // Login

    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();

    // Validate Login

    await expect(page).toHaveURL('https://practice.expandtesting.com/secure');
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Secure Area page for Automation Testing Practice' })).toBeVisible();
    await expect(page.getByText('Hi, practice!')).toBeVisible();
    await page.waitForTimeout(3000);

    // Logout

    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL('https://practice.expandtesting.com/login');
    await page.waitForTimeout(3000);
})