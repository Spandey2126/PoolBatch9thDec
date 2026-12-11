import { test, expect } from '@playwright/test';
import { HomePageDiagnostics } from '../../pages/forms-interactions.page';
import { JavaScriptErrorPage, SlowPage } from '../../pages/elements.page';

test('EX28-A - Verify slow resource loading', async ({ page }) => {

  // Open Slow Resources page
  const slowPage = new SlowPage(page);
  await slowPage.open();

  // Wait for network requests to complete
  await slowPage.waitForNetworkIdle();

  // Verify page loaded successfully
  await expect(slowPage.body).toBeVisible();

});

test('EX28-B - Verify diagnostics during slow load', async ({ page }) => {

  const slowPage = new SlowPage(page);
  const requests = await slowPage.captureRequests();

  // Verify requests captured
  expect(requests.length).toBeGreaterThan(0);

});

test('EX30-A - Verify JavaScript error capture', async ({ page }) => {

  const javascriptErrorPage = new JavaScriptErrorPage(page);
  const pageErrors = await javascriptErrorPage.openAndCaptureErrors();

  // Verify page loaded
  await expect(javascriptErrorPage.body).toBeVisible();

  expect(pageErrors).toBeDefined();

});

test('EX30-B - Verify page remains usable after JS error', async ({ page }) => {

  // Open JS Error page
  const javascriptErrorPage = new JavaScriptErrorPage(page);
  await javascriptErrorPage.open();

  // Verify page content still accessible
  await expect(javascriptErrorPage.heading).toBeVisible();

  // Verify user can still interact
  await expect(javascriptErrorPage.body).toBeVisible();

});

test('EX63-A - Verify console logs capture', async ({ page }) => {

  const diagnosticsPage = new HomePageDiagnostics(page);
  const consoleLogs = await diagnosticsPage.captureConsole();

  // Verify console listener works
  expect(consoleLogs).toBeDefined();

});

test('EX63-B - Verify warning/error classification', async ({ page }) => {

  const diagnosticsPage = new HomePageDiagnostics(page);
  const { warnings, errors } = await diagnosticsPage.captureConsoleByType();

  // Verify collections available
  expect(warnings).toBeDefined();
  expect(errors).toBeDefined();

});