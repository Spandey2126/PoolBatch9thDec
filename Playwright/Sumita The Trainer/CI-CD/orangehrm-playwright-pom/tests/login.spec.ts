import { test, expect } from '../src/fixtures/testFixtures';
import { credentials } from '../src/utils/credentials';
import loginData from '../test-data/loginData.json';

test.describe('Login page', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('valid user can log in', async ({ loginPage, dashboardPage }) => {
    await loginPage.login(credentials.username, credentials.password);
    await dashboardPage.assertLoaded();
  });

  for (const user of loginData.invalidUsers) {
    test(`shows error for ${user.name}`, async ({ loginPage }) => {
      await loginPage.login(user.username, user.password);
      await loginPage.assertInvalidCredentials();
    });
  }

  test('shows required validation when fields are empty', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await loginPage.assertRequiredValidationCount(2);
    await expect(loginPage.usernameInput).toBeVisible();
  });
});
