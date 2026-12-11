import { test, expect } from '@playwright/test';
import { DialogBoxesPage } from '../../pages/dialog-boxes.page';

test.beforeEach(async ({ page }) => {
    await new DialogBoxesPage(page).goto();
});

// The create-user control should display the modal dialog.
test('DB-01 Verify dialog box opens', async ({ page }) => {
    const dialogPage = new DialogBoxesPage(page);

    await dialogPage.openDialog();

    await expect(dialogPage.dialog).toBeVisible();
});

// Opening the modal should also display its title.
test('DB-02 Verify dialog title is displayed', async ({ page }) => {
    const dialogPage = new DialogBoxesPage(page);

    await dialogPage.openDialog();

    await expect(dialogPage.title).toBeVisible();
});

// The title-bar close control should hide the modal.
test('DB-03 Verify dialog closes using close icon', async ({ page }) => {
    const dialogPage = new DialogBoxesPage(page);

    await dialogPage.openDialog();
    await dialogPage.closeDialog();

    await expect(dialogPage.dialog).not.toBeVisible();
});

// The opened modal should expose its body content.
test('DB-04 Verify dialog content is visible', async ({ page }) => {
    const dialogPage = new DialogBoxesPage(page);

    await dialogPage.openDialog();

    await expect(dialogPage.content).toBeVisible();
});
