import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Dialog Boxes', async ({ page }) => {

    test.setTimeout(90000);

    await page.goto('https://globalsqa.com/demo-site/dialog-boxes/');
    await expect(page.getByRole('tab', { name: 'Form', exact: true })).toBeVisible();

    // Form

    const form = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(form.getByText('Existing Users:')).toBeVisible();
    await expect(form.getByRole('cell', { name: 'john.doe@example.com' })).toBeVisible();
    await expect(form.locator('#users-contain tbody tr')).toHaveCount(1);
    await page.waitForTimeout(3000);

    // Open dialog, default values, then Cancel

    await form.getByRole('button', { name: 'Create new user' }).click();
    await expect(form.getByRole('dialog')).toBeVisible();
    await expect(form.getByText('All form fields are required.')).toBeVisible();
    await expect(form.locator('#name')).toHaveValue('Jane Smith');
    await expect(form.locator('#email')).toHaveValue('jane@smith.com');
    await page.waitForTimeout(3000);

    await form.getByRole('button', { name: 'Cancel' }).click();
    await expect(form.getByRole('dialog')).toBeHidden();
    await page.waitForTimeout(3000);

    // Open dialog again, fill and create an account

    await form.getByRole('button', { name: 'Create new user' }).click();
    await form.locator('#name').fill('Prabir');
    await form.locator('#email').fill('prabir@gmail.com');
    await form.locator('#password').fill('prabir123');
    await page.waitForTimeout(3000);

    await form.getByRole('button', { name: 'Create an account' }).click();
    await expect(form.getByRole('dialog')).toBeHidden();
    await expect(form.locator('#users-contain tbody tr')).toHaveCount(2);
    await expect(form.getByRole('cell', { name: 'Prabir', exact: true })).toBeVisible();
    await expect(form.getByRole('cell', { name: 'prabir@gmail.com' })).toBeVisible();
    await page.waitForTimeout(3000);

    // Message Box

    await page.getByRole('tab', { name: 'Message Box' }).click();

    const message = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(message.getByRole('dialog')).toBeVisible();
    await expect(message.getByText('Download complete')).toBeVisible();
    await expect(message.getByText('Your files have downloaded successfully')).toBeVisible();
    await page.waitForTimeout(3000);

    await message.getByRole('button', { name: 'Ok' }).click();
    await expect(message.getByRole('dialog')).toBeHidden();
    await page.waitForTimeout(3000);

    // Confirmation Box

    await page.getByRole('tab', { name: 'Confirmation Box' }).click();

    const confirm = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(confirm.getByRole('dialog')).toBeVisible();
    await expect(confirm.getByText('Empty the recycle bin?')).toBeVisible();
    await expect(confirm.getByText('These items will be permanently deleted')).toBeVisible();
    await page.waitForTimeout(3000);

    await confirm.getByRole('button', { name: 'Delete all items' }).click();
    await expect(confirm.getByRole('dialog')).toBeHidden();
    await page.waitForTimeout(3000);
})