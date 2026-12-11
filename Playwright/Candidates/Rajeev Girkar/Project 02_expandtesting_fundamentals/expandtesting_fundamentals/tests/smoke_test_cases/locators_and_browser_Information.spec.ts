import { test, expect } from '@playwright/test';
import { BrowserInfoPage, LocatorStrategiesPage } from '../../pages/forms-interactions.page';

test('EX08-A - Verify locating elements using different locator strategies', async ({ page }) => {

  // Open Login page
  const loginPage = new LocatorStrategiesPage(page);
  await loginPage.open();

  // Locate using ID
  await expect(loginPage.username).toBeVisible();

  // Locate using CSS Selector
  await expect(loginPage.password).toBeVisible();

  // Locate using Label
  await expect(
    loginPage.usernameLabel
  ).toBeVisible();

  // Locate using Role
  await expect(
    loginPage.loginButton
  ).toBeVisible();

});

test('EX08-B - Verify scoped locators', async ({ page }) => {

  // Open Login page
  const loginPage = new LocatorStrategiesPage(page);
  await loginPage.open();

  await expect(
    loginPage.scopedUsername
  ).toBeVisible();

  await expect(
    loginPage.passwordLabel
  ).toBeVisible();

  await expect(
    loginPage.scopedLoginButton
  ).toBeVisible();

});

test('EX09-A - Verify browser detection', async ({ page, browserName }) => {

  // Open page
  const browserInfoPage = new BrowserInfoPage(page);
  await browserInfoPage.open();

  // Verify browser name
  expect(
    ['chromium', 'firefox', 'webkit']
  ).toContain(browserName);

  console.log(`Running on ${browserName}`);

});

test('EX09-B - Verify browser information consistency', async ({ page, browserName }) => {

  // Open page
  const browserInfoPage = new BrowserInfoPage(page);
  await browserInfoPage.open();

  // Get User Agent
  const userAgent = await browserInfoPage.userAgent();

  // Verify User Agent returned
  expect(userAgent.length).toBeGreaterThan(0);

  // Verify browser mapping
  if (browserName === 'chromium') {
    expect(userAgent).toContain('Chrome');
  }

  if (browserName === 'firefox') {
    expect(userAgent).toContain('Firefox');
  }

  console.log('Browser:', browserName);
  console.log('User Agent:', userAgent);

});