import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Sample Page Test', async ({ page }) => {

    test.setTimeout(90000);

    await page.goto('https://globalsqa.com/samplepagetest/');
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();

    // File upload, file is created in memory

    await page.locator('input[type="file"]').setInputFiles({
        name: 'test.png',
        mimeType: 'image/png',
        buffer: Buffer.from('fake image data'),
    });
    await expect(page.locator('input[type="file"]')).toHaveValue(/test\.png/);
    await page.waitForTimeout(3000);

    // Name, Email, Website

    await page.getByLabel('Name').fill('Prabir');
    await expect(page.getByLabel('Name')).toHaveValue('Prabir');

    await page.getByLabel('Email').fill('prabir@gmail.com');
    await expect(page.getByLabel('Email')).toHaveValue('prabir@gmail.com');

    await page.getByLabel('Website').fill('https://globalsqa.com');
    await expect(page.getByLabel('Website')).toHaveValue('https://globalsqa.com');
    await page.waitForTimeout(3000);

    // Experience dropdown

    await page.locator('#g2599-experienceinyears').selectOption({ index: 1 });
    await expect(page.locator('#g2599-experienceinyears')).not.toHaveValue('');
    await page.waitForTimeout(3000);

    // Expertise checkboxes

    await page.getByRole('checkbox').first().check();
    await expect(page.getByRole('checkbox').first()).toBeChecked();
    await page.getByRole('checkbox').nth(1).check();
    await expect(page.getByRole('checkbox').nth(1)).toBeChecked();
    await page.getByRole('checkbox').first().uncheck();
    await expect(page.getByRole('checkbox').first()).not.toBeChecked();
    await page.waitForTimeout(3000);

    // Education radio buttons

    await page.getByLabel('Graduate', { exact: true }).check();
    await expect(page.getByLabel('Graduate', { exact: true })).toBeChecked();

    await page.getByLabel('Post Graduate').check();
    await expect(page.getByLabel('Post Graduate')).toBeChecked();
    await expect(page.getByLabel('Graduate', { exact: true })).not.toBeChecked();
    await page.waitForTimeout(3000);

    // Alert box, it is a confirm dialog, click OK

    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('Do you really fill rest of the form?');
        await dialog.accept();
    });
        // Alert box, it is a confirm dialog, click OK

        page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('Do you really fill rest of the form?');
        await dialog.accept();
    });
    await page.getByRole('button', { name: 'Alert Box : Click Here' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Alert Box : Click Here' }).click();
    await page.waitForTimeout(3000);

    // Alert box, click Cancel

    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        await dialog.dismiss();
    });
    await page.getByRole('button', { name: 'Alert Box : Click Here' }).click();
    await page.waitForTimeout(3000);

    // Comment

    await page.getByLabel('Comment').fill('This is a test comment');
    await expect(page.getByLabel('Comment')).toHaveValue('This is a test comment');
    await page.waitForTimeout(3000);
})