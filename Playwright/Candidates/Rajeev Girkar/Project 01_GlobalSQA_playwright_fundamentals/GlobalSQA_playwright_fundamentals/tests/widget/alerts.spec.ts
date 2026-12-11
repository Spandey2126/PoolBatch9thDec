import { test, expect } from '@playwright/test';
import { AlertBoxPage } from '../../pages/alert-box.page';

test.beforeEach(async ({ page }) => {
    await new AlertBoxPage(page).goto();
});

// The trigger should open a native alert dialog.
test('AB-01 Verify simple alert appears', async ({ page }) => {
    const alertPage = new AlertBoxPage(page);

    page.on('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
    });

    await alertPage.triggerAlert();
});

// The dialog should expose the expected alert message.
test('AB-02 Verify alert text is correct', async ({ page }) => {
    const alertPage = new AlertBoxPage(page);

    page.on('dialog', async dialog => {
        expect(dialog.message()).toBe('I am an alert box!');
        await dialog.accept();
    });

    await alertPage.triggerAlert();
});

// Accepting the alert should dismiss it without blocking the page.
test('AB-03 Verify alert can be accepted', async ({ page }) => {
    const alertPage = new AlertBoxPage(page);

    page.on('dialog', async dialog => {
        await dialog.accept();
    });

    await alertPage.triggerAlert();
});

// After dismissal, the browser should remain on the alert demo.
test('AB-04 Verify page continues after alert acceptance', async ({ page }) => {
    const alertPage = new AlertBoxPage(page);

    page.on('dialog', async dialog => {
        await dialog.accept();
    });

    await alertPage.triggerAlert();
    await expect(page).toHaveURL(/alertbox/);
});
