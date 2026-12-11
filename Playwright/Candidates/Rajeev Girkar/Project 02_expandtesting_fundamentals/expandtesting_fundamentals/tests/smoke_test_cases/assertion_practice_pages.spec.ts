import { test, expect } from '@playwright/test';
import { CheckboxesPage } from '../../pages/widgets.page';
import { HomePage } from '../../pages/navigation.page';
import { LoginPage } from '../../pages/authentication.page';

test('EX69-A - Verify "Should Be" assertions', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.open();

  expect(await homePage.title()).toMatch(/Expand Testing/);
  await expect(homePage.body).toBeVisible();
  await expect(homePage.body).toBeEnabled();

});

test('EX69-B - Verify additional state assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.username).toBeEditable();
  await expect(loginPage.password).toBeEditable();

});

test('EX70-A - Verify "Should Have" assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  await expect(loginPage.username)
    .toHaveAttribute('name', 'username');

  await expect(loginPage.submitButton)
    .toHaveText('Login');

});

test('EX70-B - Verify count/value assertions', async ({ page }) => {

  const checkboxesPage = new CheckboxesPage(page);
  await checkboxesPage.open();

  await expect(
    checkboxesPage.checkboxes
  ).toHaveCount(2);

});

test('EX71-A - Verify equality assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  const title = await loginPage.title();

  expect(title).toBe('Test Login Page for Automation Testing Practice');

});

test('EX71-B - Verify negative equality assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  const title = await loginPage.title();

  expect(title).not.toBe('Home Page');

});

test('EX72-A - Verify regex matching assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  expect(loginPage.url()).toMatch(/login/);

});

test('EX72-B - Verify negative regex assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  expect(loginPage.url()).not.toMatch(/secure/);

});

test('EX73-A - Verify contains assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  await expect(loginPage.body)
    .toContainText('Login');

});

test('EX73-B - Verify negative contains assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  await expect(loginPage.body)
    .not.toContainText('Logout');

});

test('EX74-A - Verify include assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  const currentUrl = loginPage.url();

  expect(currentUrl).toContain('/login');

});

test('EX74-B - Verify negative include assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  const currentUrl = loginPage.url();

  expect(currentUrl).not.toContain('/secure');

});

test('EX75-A - Verify element existence assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.submitButton)
    .toBeVisible();

});

test('EX75-B - Verify non-existing element assertions', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();

  await expect(loginPage.logoutButton)
    .toHaveCount(0);

});