import { test, expect } from '@playwright/test';
import {
  AddRemoveElementsPage,
  ChallengingDomPage,
  DynamicContentPage,
  DynamicControlsPage,
  DynamicLoadingPage,
  NotificationPage,
} from '../../pages/elements.page';

test('EX16-A - Verify add/remove elements', async ({ page }) => {

  // Open Add Remove Elements page
  const addRemovePage = new AddRemoveElementsPage(page);
  await addRemovePage.open();
  await addRemovePage.add();

  // Verify Delete button appears
  await expect(
    addRemovePage.deleteButtons
  ).toBeVisible();

});

test('EX16-B - Verify multiple add/remove actions', async ({ page }) => {

  // Open Add Remove Elements page
  const addRemovePage = new AddRemoveElementsPage(page);
  await addRemovePage.open();
  await addRemovePage.add(3);

  // Verify multiple delete buttons
  await expect(
    addRemovePage.deleteButtons
  ).toHaveCount(3);

  // Remove one element
  await addRemovePage.deleteFirst();

  // Verify count reduced
  await expect(
    addRemovePage.deleteButtons
  ).toHaveCount(2);

});

test('EX18-A - Verify notification message display', async ({ page }) => {

  // Open Notification Messages page
  const notificationPage = new NotificationPage(page);
  await notificationPage.open();
  await notificationPage.trigger();

  // Verify notification displayed
  await expect(notificationPage.message)
    .toBeVisible();

});

test('EX18-B - Verify notification update/close', async ({ page }) => {

  // Open Notification Messages page
  const notificationPage = new NotificationPage(page);
  await notificationPage.open();
  await notificationPage.trigger();

  // Verify notification visible
  await expect(notificationPage.message)
    .toBeVisible();

  // Close notification if close icon exists
  await notificationPage.closeIfAvailable();

});

test('EX48-A - Verify dynamic content refresh', async ({ page }) => {

  // Open Dynamic Content page
  const dynamicContentPage = new DynamicContentPage(page);
  await dynamicContentPage.open();

  // Capture content
  const contentBefore = await dynamicContentPage.content.textContent();

  // Refresh page
  await dynamicContentPage.reload();

  // Capture content again
  const contentAfter = await dynamicContentPage.content.textContent();

  // Verify content exists
  expect(contentAfter).toBeTruthy();

});

test('EX48-B - Verify fixed vs dynamic content', async ({ page }) => {

  // Open Dynamic Content page
  const dynamicContentPage = new DynamicContentPage(page);
  await dynamicContentPage.open();

  // Verify page loads
  await expect(dynamicContentPage.content)
    .toBeVisible();

  // Refresh page
  await dynamicContentPage.reload();

  // Verify content section still visible
  await expect(dynamicContentPage.content)
    .toBeVisible();

});

test('EX49-A - Verify remove/add checkbox', async ({ page }) => {

  // Open Dynamic Controls page
  const dynamicControlsPage = new DynamicControlsPage(page);
  await dynamicControlsPage.open();
  await dynamicControlsPage.removeCheckbox();

  // Verify message displayed
  await expect(dynamicControlsPage.message)
    .toContainText('gone');

  // Add checkbox back
  await dynamicControlsPage.addCheckbox();

  // Verify checkbox visible
  await expect(
    dynamicControlsPage.checkbox
  ).toBeVisible();

});

test('EX49-B - Verify enable/disable input', async ({ page }) => {

  // Open Dynamic Controls page
  const dynamicControlsPage = new DynamicControlsPage(page);
  await dynamicControlsPage.open();
  await dynamicControlsPage.enableInput();

  // Verify enabled
  await expect(
    dynamicControlsPage.textInput
  ).toBeEnabled();

  // Disable input
  await dynamicControlsPage.disableInput();

  // Verify disabled
  await expect(
    dynamicControlsPage.textInput
  ).toBeDisabled();

});

test('EX50-A - Verify hidden element loading', async ({ page }) => {

  // Open Dynamic Loading Example 1
  const dynamicLoadingPage = new DynamicLoadingPage(page);
  await dynamicLoadingPage.open();
  await dynamicLoadingPage.openExample('Example 1');
  await dynamicLoadingPage.start();

  // Verify hidden element appears
  await expect(
    dynamicLoadingPage.finish
  ).toBeVisible();

});

test('EX50-B - Verify dynamically inserted content', async ({ page }) => {

  // Open Dynamic Loading Example 2
  const dynamicLoadingPage = new DynamicLoadingPage(page);
  await dynamicLoadingPage.open();
  await dynamicLoadingPage.openExample('Example 2');
  await dynamicLoadingPage.start();

  // Verify content loaded
  await expect(
    dynamicLoadingPage.finish
  ).toContainText('Hello World!');

});

test('EX53-A - Verify interaction with dynamic ID', async ({ page }) => {

  // Open Challenging DOM page
  const challengingDomPage = new ChallengingDomPage(page);
  await challengingDomPage.open();
  await challengingDomPage.clickFirstActionButton();

  // Verify page remains accessible
  await expect(challengingDomPage.table)
    .toBeVisible();

});

test('EX53-B - Verify locator works across refresh', async ({ page }) => {

  // Open Challenging DOM page
  const challengingDomPage = new ChallengingDomPage(page);
  await challengingDomPage.open();
  await challengingDomPage.reload();
  await challengingDomPage.clickFirstActionButton();

  // Verify table displayed
  await expect(challengingDomPage.table)
    .toBeVisible();

});