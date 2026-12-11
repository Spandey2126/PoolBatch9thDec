import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Alert Box', async ({ page }) => {

    test.setTimeout(90000);

    await page.goto('https://globalsqa.com/demo-site/alertbox/');
    await expect(page.getByRole('tab', { name: 'Simple Alert Box' })).toBeVisible();

    // Simple Alert Box

    await expect(page.locator('.resp-tab-content-active').getByText('Click the button to display an alert box:')).toBeVisible();

    page.once('dialog', async dialog => {
        console.log(dialog.message());
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
    });
    await page.locator('.resp-tab-content-active').getByRole('button', { name: 'Try it' }).click();
    await page.waitForTimeout(3000);

    // Confirmation Box, click OK

    await page.getByRole('tab', { name: 'Confirmation Box' }).click();

    page.once('dialog', async dialog => {
        console.log(dialog.message());
        expect(dialog.type()).toBe('confirm');
        await dialog.accept();
    });
    await page.locator('.resp-tab-content-active').getByRole('button', { name: 'Try it' }).click();
    await page.waitForTimeout(3000);

    // Confirmation Box, click Cancel

    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        await dialog.dismiss();
    });
    await page.locator('.resp-tab-content-active').getByRole('button', { name: 'Try it' }).click();
    await page.waitForTimeout(3000);

    // Prompt Box, enter a name

    await page.getByRole('tab', { name: 'Prompt Box' }).click();
    await expect(page.locator('.resp-tab-content-active').getByText('Click the button to demonstrate the prompt box.')).toBeVisible();

    page.once('dialog', async dialog => {
        console.log(dialog.message());
        expect(dialog.type()).toBe('prompt');
        await dialog.accept('Prabir');
    });
    await page.locator('.resp-tab-content-active').getByRole('button', { name: 'Try it' }).click();
    await page.waitForTimeout(3000);

    // Prompt Box, cancel

    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        await dialog.dismiss();
    });
    await page.locator('.resp-tab-content-active').getByRole('button', { name: 'Try it' }).click();
    await page.waitForTimeout(3000);
})