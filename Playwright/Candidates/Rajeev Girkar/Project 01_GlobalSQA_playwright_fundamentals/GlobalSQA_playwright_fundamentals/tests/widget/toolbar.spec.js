import { test, expect } from '@playwright/test';
import { ToolbarPage } from '../../pages/toolbar.page';

test.beforeEach(async ({ page }) => {
    await new ToolbarPage(page).goto();
});

// The toolbar should be visible in its embedded demo frame.
test('TB-01 Verify toolbar is displayed', async ({ page }) => {
    const toolbarPage = new ToolbarPage(page);

    await expect(toolbarPage.toolbar).toBeVisible();
});

// Activating Undo should leave its toolbar control available.
test('TB-02 Verify toolbar button click', async ({ page }) => {
    const toolbarPage = new ToolbarPage(page);

    await toolbarPage.clickButton('undo');

    await expect(toolbarPage.button('undo')).toBeVisible();
});

// Activating Bold should leave its toolbar control available.
test('TB-03 Verify toolbar action execution', async ({ page }) => {
    const toolbarPage = new ToolbarPage(page);

    await toolbarPage.clickButton('bold');

    await expect(toolbarPage.button('bold')).toBeVisible();
});
