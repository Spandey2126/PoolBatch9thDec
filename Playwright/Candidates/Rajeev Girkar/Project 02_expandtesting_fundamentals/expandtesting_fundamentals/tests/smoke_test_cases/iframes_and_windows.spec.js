import { test, expect } from '@playwright/test';
import { IframePage, WindowsPage } from '../../pages/forms-interactions.page';

test('EX44-A - Verify email subscription iframe', async ({ page }) => {

  // Open iFrame page
  const iframePage = new IframePage(page);
  await iframePage.open();

  // Verify iframe content is loaded
  await expect(
    iframePage.emailFrameBody
  ).toBeVisible();

});

test('EX44-B - Verify TinyMCE and YouTube iframe', async ({ page }) => {

  // Open iFrame page
  const iframePage = new IframePage(page);
  await iframePage.open();

  // Verify editor content visible
  await expect(
    iframePage.editorBody
  ).toBeVisible();

  // Verify text can be edited
  await iframePage.editFrameText('Playwright Automation');

  await expect(
    iframePage.editorBody
  ).toContainText('Playwright Automation');

});

test('EX45-A - Verify popup window opens', async ({ page }) => {

  // Open Windows page
  const windowsPage = new WindowsPage(page);
  await windowsPage.open();

  // Wait for popup
  const popup = await windowsPage.openPopup();

  // Verify popup opened
  expect(popup.url()).toMatch(/new/);

  // Verify popup page visible
  await expect(
    popup.body
  ).toBeVisible();

});

test('EX45-B - Verify popup window closes correctly', async ({ page }) => {

  // Open Windows page
  const windowsPage = new WindowsPage(page);
  await windowsPage.open();

  // Open popup
  const popup = await windowsPage.openPopup();

  // Verify popup opened
  await expect(
    popup.body
  ).toBeVisible();

  // Close popup
  await popup.close();

  // Verify parent page still active
  expect(windowsPage.url()).toMatch(/windows/);

});