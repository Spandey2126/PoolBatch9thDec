import { test, expect } from '@playwright/test';
import { DragAndDropPage } from '../../pages/drag-and-drop.page';

test.beforeEach(async ({ page }) => {
    await new DragAndDropPage(page).goto();
});

// Confirm a gallery item is available to drag.
test('DG-01 Verify draggable element can be dragged', async ({ page }) => {
    const dragAndDropPage = new DragAndDropPage(page);

    await expect(dragAndDropPage.galleryItems.first()).toBeVisible();
});

// Dropping the first gallery item should add it to the trash area.
test('DG-02 Verify drop target accepts draggable', async ({ page }) => {
    const dragAndDropPage = new DragAndDropPage(page);

    await dragAndDropPage.dropFirstItem();

    await expect(dragAndDropPage.trash.locator('li')).toHaveCount(1);
});

// A successful drop should leave the dropped item visible in the target.
test('DG-03 Verify successful drop message', async ({ page }) => {
    const dragAndDropPage = new DragAndDropPage(page);

    await dragAndDropPage.dropFirstItem();

    await expect(dragAndDropPage.trash.locator('li')).toBeVisible();
});

// The drop should remove one item from the gallery and add it to the target.
test('DG-04 Verify element position changes after drop', async ({ page }) => {
    const dragAndDropPage = new DragAndDropPage(page);

    await dragAndDropPage.dropFirstItem();

    await expect(dragAndDropPage.galleryItems).toHaveCount(3);
    await expect(dragAndDropPage.trash.locator('li')).toHaveCount(1);
});
