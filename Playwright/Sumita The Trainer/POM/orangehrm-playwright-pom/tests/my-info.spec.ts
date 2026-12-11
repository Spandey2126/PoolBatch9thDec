import { test, expect } from '../src/fixtures/testFixtures';
import { credentials } from '../src/utils/credentials';

test.describe('My Info page', () => {
  test.beforeEach(async ({ loginPage, dashboardPage, myInfoPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
    await dashboardPage.assertLoaded();
    await dashboardPage.openMyInfo();
    await myInfoPage.assertLoaded();
  });

  test('shows personal details fields', async ({ myInfoPage }) => {
    await expect(myInfoPage.firstNameInput).toBeEditable();
    await expect(myInfoPage.middleNameInput).toBeEditable();
    await expect(myInfoPage.lastNameInput).toBeEditable();
    await expect(myInfoPage.saveButtons.first()).toBeVisible();
  });

  test('reads the current employee name', async ({ myInfoPage }) => {
    const employeeName = await myInfoPage.getEmployeeName();

    expect(employeeName.firstName.trim()).not.toBe('');
    expect(employeeName.lastName.trim()).not.toBe('');
  });
});
