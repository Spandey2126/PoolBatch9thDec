import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Register, Login and Logout Flow', async ({ page }) => {

    // New unique username every run 
    const username = `user${Date.now()}`;
    const password = 'Test@1234';

    await page.goto('https://practice.expandtesting.com/login');
    await expect(page.getByRole('heading', { name: 'Test Login page for Automation Testing Practice' })).toBeVisible();

    // Go to Register page

    await page.getByRole('link', { name: 'here', exact: true }).click();
    await expect(page).toHaveURL('https://practice.expandtesting.com/register');
    await expect(page.getByRole('heading', { name: 'Test Register page for Automation Testing Practice' })).toBeVisible();

    // Register

    await page.getByLabel('Username').fill(username);
    await page.getByLabel('Password', { exact: true }).fill(password);
    await page.getByLabel('Confirm Password').fill(password);
    await page.getByRole('button', { name: 'Register' }).click();

    // Validate Register

    await expect(page).toHaveURL('https://practice.expandtesting.com/login');
    await expect(page.getByText('Successfully registered, you can log in now.')).toBeVisible();
    await page.waitForTimeout(3000);

    // Login

    await page.getByLabel('Username').fill(username);
    await page.getByLabel('Password', { exact: true }).fill(password);
    await page.getByRole('button', { name: 'Login' }).click();

    // Validate Login

    await expect(page).toHaveURL('https://practice.expandtesting.com/secure');
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    await expect(page.getByText(`Hi, ${username}!`)).toBeVisible();
    await page.waitForTimeout(3000);

    // Logout

    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL('https://practice.expandtesting.com/login');
    await page.waitForTimeout(3000);
})