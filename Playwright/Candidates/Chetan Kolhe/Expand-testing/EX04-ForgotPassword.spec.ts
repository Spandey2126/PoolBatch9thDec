import { test, expect } from '@playwright/test';

test.describe('EX04 - ForgotPassword', () => {
  test('Scenario A', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/');
    await expect(page).toHaveTitle(/Automation Testing/i);
     if (page.url().includes('google_vignette')) {
    await page.goBack();
}
    await page.getByRole('link',{name: 'Try it out'}).nth(3).click();
    
    await page.getByLabel('E-mail').fill('test@example.com');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Retrieve password' }).click();

    await expect(page.getByRole('heading', { name: 'Password reset page for Automation Testing Practice' })).toBeVisible();
    await expect(page.getByText('An e-mail has been sent to you which explains how to reset your password.')).toBeVisible();
    await page.waitForTimeout(3000);
  });
});
