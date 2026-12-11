import { test, expect } from '../src/fixtures/testFixtures';
import { credentials } from '../src/utils/credentials';

test.describe('Dashboard page', () => {
  test.beforeEach(async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
    await dashboardPage.assertLoaded();
  });

  test('displays dashboard widgets', async ({ dashboardPage }) => {
    await expect(dashboardPage.dashboardWidgets.first()).toBeVisible();
    expect(await dashboardPage.dashboardWidgets.count()).toBeGreaterThan(0);
  });

  test('can navigate to My Info', async ({ dashboardPage, myInfoPage }) => {
    await dashboardPage.openMyInfo();
    await myInfoPage.assertLoaded();
  });
});
