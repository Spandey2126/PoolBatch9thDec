import { test, expect } from '@playwright/test';
import { ContextMenuPage, JavaScriptDialogsPage } from '../../pages/elements.page';
import { JQueryMenuPage } from '../../pages/widgets.page';

test('EX29-A - Verify Alert and Confirm dialogs', async ({ page }) => {

  // Open JavaScript Alerts page
  const dialogsPage = new JavaScriptDialogsPage(page);
  await dialogsPage.open();
  expect(await dialogsPage.acceptAlert()).toBe('alert');
  expect(await dialogsPage.acceptConfirm()).toBe('confirm');

  // Verify result message
  await expect(dialogsPage.response)
    .toBeVisible();

});

test('EX29-B - Verify Prompt dialog behavior', async ({ page }) => {

  // Open JavaScript Alerts page
  const dialogsPage = new JavaScriptDialogsPage(page);
  await dialogsPage.open();
  expect(await dialogsPage.enterPrompt('Rajeev')).toBe('prompt');

  // Verify entered text
  await expect(dialogsPage.response)
    .toContainText('Rajeev');

});

test('EX35-A - Verify context menu action', async ({ page }) => {

  // Open Context Menu page
  const contextMenuPage = new ContextMenuPage(page);
  await contextMenuPage.open();
  const message = await contextMenuPage.rightClick();

  // Verify alert appears
  expect(message).toContain('context menu');

});

test('EX35-B - Verify invalid context menu actions', async ({ page }) => {

  // Open Context Menu page
  const contextMenuPage = new ContextMenuPage(page);
  await contextMenuPage.open();
  await contextMenuPage.clickNormally();

  // Verify area still visible
  await expect(contextMenuPage.contextArea)
    .toBeVisible();

});

test('EX31-A - Verify JQuery UI navigation', async ({ page }) => {

  // Open JQuery UI Menu page
  const menuPage = new JQueryMenuPage(page);
  await menuPage.open();

  // Verify menu displayed
  await expect(menuPage.menu)
    .toBeVisible();

  // Hover Enabled option
  await menuPage.hoverEnabled();

  // Verify submenu appears
  await expect(menuPage.menu)
    .toBeVisible();

});

test('EX31-B - Verify widget links', async ({ page }) => {

  // Open JQuery UI Menu page
  const menuPage = new JQueryMenuPage(page);
  await menuPage.open();

  // Verify menu options available
  await expect(menuPage.downloads)
    .toBeVisible();

  await expect(menuPage.enabled)
    .toBeVisible();

});

test('EX32-A - Verify JQuery nested menu interaction', async ({ page }) => {

  // Open JQuery UI Menu page
  const menuPage = new JQueryMenuPage(page);
  await menuPage.open();

  // Navigate nested menu
  await menuPage.hoverEnabled();
  await menuPage.hoverDownloads();

  // Verify submenu displayed
  await expect(menuPage.pdf)
    .toBeVisible();

});

test('EX32-B - Verify disabled menu items', async ({ page }) => {

  // Open JQuery UI Menu page
  const menuPage = new JQueryMenuPage(page);
  await menuPage.open();

  // Verify disabled item visible
  await expect(menuPage.disabled)
    .toBeVisible();

});
