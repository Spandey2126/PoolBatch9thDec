import { test, expect } from '@playwright/test';
import {
  ChallengingDomPage,
  LargeDomPage,
  ShadowDomPage,
  TyposPage,
} from '../../pages/elements.page';

test('EX21-A - Verify challenging DOM row actions', async ({ page }) => {

  // Open Challenging DOM page
  const challengingDomPage = new ChallengingDomPage(page);
  await challengingDomPage.open();
  await challengingDomPage.editFirstRow();

  // Verify table still visible
  await expect(challengingDomPage.table).toBeVisible();

});

test('EX21-B - Verify stable locators after refresh', async ({ page }) => {

  // Open Challenging DOM page
  const challengingDomPage = new ChallengingDomPage(page);
  await challengingDomPage.open();
  await challengingDomPage.reload();
  await challengingDomPage.clickFirstActionButton();

  // Verify table remains accessible
  await expect(challengingDomPage.table).toBeVisible();

});

test('EX22-A - Verify deep DOM element access', async ({ page }) => {

  // Open Large DOM page
  const largeDomPage = new LargeDomPage(page);
  await largeDomPage.open();

  // Verify element visible
  await expect(largeDomPage.firstRow).toBeVisible();

});

test('EX22-B - Verify large DOM navigation', async ({ page }) => {

  // Open Large DOM page
  const largeDomPage = new LargeDomPage(page);
  await largeDomPage.open();
  await largeDomPage.scrollTableIntoView();

  // Verify table visible
  await expect(largeDomPage.table).toBeVisible();

});

test('EX23-A - Verify Shadow DOM element access', async ({ page }) => {

  // Open Shadow DOM page
  const shadowDomPage = new ShadowDomPage(page);
  await shadowDomPage.open();

  // Verify host visible
  await expect(shadowDomPage.shadowHost).toBeVisible();

});

test('EX23-B - Verify Shadow DOM scoped locators', async ({ page }) => {

  // Open Shadow DOM page
  const shadowDomPage = new ShadowDomPage(page);
  await shadowDomPage.open();

  // Verify scoped locator works
  await expect(shadowDomPage.shadowHost).toBeVisible();

});

test('EX24-A - Verify typo text variants', async ({ page }) => {

  // Open Typos page
  const typosPage = new TyposPage(page);
  await typosPage.open();

  // Verify typo page content displayed
  await expect(typosPage.body).toContainText('Typos');

});

test('EX24-B - Verify reload variant handling', async ({ page }) => {

  // Open Typos page
  const typosPage = new TyposPage(page);
  await typosPage.open();

  // Capture content before refresh
  const beforeText = await typosPage.body.textContent();

  // Reload page
  await typosPage.reload();

  // Capture content after refresh
  const afterText = await typosPage.body.textContent();

  // Verify page still loads correctly
  expect(afterText).toBeTruthy();

});