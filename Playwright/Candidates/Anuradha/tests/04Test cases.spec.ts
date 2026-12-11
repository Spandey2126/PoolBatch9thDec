import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InputsPage } from '../pages/InputsPage';

test.describe('Expand Testing Fundamentals', () => {

  test('EX01-A Web Inputs', async ({ page }) => {
    const inputsPage = new InputsPage(page);

    await inputsPage.navigate();
    await inputsPage.enterNumber('42');

    await expect(inputsPage.numberInput).toHaveValue('42');
  });

  test('EX02-A Login and Logout', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'practice',
      'SuperSecretPassword!'
    );

    await expect(page).toHaveURL(/secure/);

    await expect(
      page.locator('#flash')
    ).toContainText('You logged into a secure area!');
  });

});