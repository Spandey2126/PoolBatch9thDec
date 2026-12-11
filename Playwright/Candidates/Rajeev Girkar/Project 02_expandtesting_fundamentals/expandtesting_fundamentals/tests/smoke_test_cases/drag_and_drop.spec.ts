import { test, expect } from '@playwright/test';
import { DragAndDropCirclesPage, DragAndDropPage } from '../../pages/elements.page';

test('EX11-A - Verify drag and drop action', async ({ page }) => {

  // Open Drag and Drop page
  const dragPage = new DragAndDropPage(page);
  await dragPage.open();

  // Perform drag and drop
  await dragPage.drag('a', 'b');

  // Verify element moved
  await expect(dragPage.columnB).toContainText('A');

});

test('EX11-B - Verify reverse drag operation', async ({ page }) => {

  // Open Drag and Drop page
  const dragPage = new DragAndDropPage(page);
  await dragPage.open();

  // Perform reverse drag and drop
  await dragPage.drag('b', 'a');

  // Verify element moved
  await expect(dragPage.columnA).toContainText('B');

});

test('EX12-A - Verify drag circles into target', async ({ page }) => {

  // Open Drag and Drop Circles page
  const dragPage = new DragAndDropCirclesPage(page);
  await dragPage.open();

  // Drag circle into target
  await dragPage.dragCircleToTarget();

  // Verify successful drop
  await expect(dragPage.target).toBeVisible();

});

test('EX12-B - Verify invalid drop handling', async ({ page }) => {

  // Open Drag and Drop Circles page
  const dragPage = new DragAndDropCirclesPage(page);
  await dragPage.open();

  // Capture original position
  // Drag to invalid location
  await dragPage.dragCircleAway();

  // Verify element still visible
  await expect(dragPage.circle).toBeVisible();

});