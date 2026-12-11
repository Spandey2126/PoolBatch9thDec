import { test, expect } from '@playwright/test';
import { DraggablePage } from '../../pages/draggable.page';

test.beforeEach(async ({ page }) => {
    await new DraggablePage(page).goto();
});

// The demo box should be present before any drag interaction.
test('DR-01 Verify box is draggable', async ({ page }) => {
    const draggablePage = new DraggablePage(page);

    await expect(draggablePage.box).toBeVisible();
});

// A horizontal drag should increase the box's x-coordinate.
test('DR-02 Verify horizontal movement', async ({ page }) => {
    const draggablePage = new DraggablePage(page);
    const before = await draggablePage.box.boundingBox();

    await draggablePage.dragBy(150, 0);

    const after = await draggablePage.box.boundingBox();
    expect(before).not.toBeNull();
    expect(after?.x).toBeGreaterThan(before!.x);
});

// A vertical drag should increase the box's y-coordinate.
test('DR-03 Verify vertical movement', async ({ page }) => {
    const draggablePage = new DraggablePage(page);
    const before = await draggablePage.box.boundingBox();

    await draggablePage.dragBy(0, 150);

    const after = await draggablePage.box.boundingBox();
    expect(before).not.toBeNull();
    expect(after?.y).toBeGreaterThan(before!.y);
});

// A large drag should not remove the box from the demo.
test('DR-04 Verify restricted boundary behavior', async ({ page }) => {
    const draggablePage = new DraggablePage(page);

    await expect(draggablePage.box).toBeVisible();
    await draggablePage.dragBy(1000, 1000);
    await expect(draggablePage.box).toBeVisible();
});

// Dragging to a page coordinate should change the box's position.
test('DR-05 Verify box position update', async ({ page }) => {
    const draggablePage = new DraggablePage(page);
    const before = await draggablePage.box.boundingBox();

    await draggablePage.dragToPagePosition(200, 200);

    const after = await draggablePage.box.boundingBox();
    expect(before).not.toBeNull();
    expect(after?.x).not.toEqual(before?.x);
    expect(after?.y).not.toEqual(before?.y);
});
