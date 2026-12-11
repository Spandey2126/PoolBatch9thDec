import { test, expect } from '@playwright/test';

test.describe('Expand Testing Fundamentals', () => {

  test('EX01-A Web Inputs', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/inputs');

    const input = page.locator('input[type="number"]');

    await input.fill('42');

    await expect(input).toHaveValue('42');
  });

  test('EX02-A Login and Logout', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/login');

    await page.getByLabel('Username').fill('practice');
    await page.getByLabel('Password').fill('SuperSecretPassword!');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/secure/);

    await expect(page.locator('#flash'))
      .toContainText('You logged into a secure area');

    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page).toHaveURL(/login/);
  });

  test('EX10-A Radio Buttons', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/radio-buttons');

    const yesRadio = page.locator('input[type="radio"]').first();

    await yesRadio.check();

    await expect(yesRadio).toBeChecked();
  });

  test('EX14-A File Upload', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/upload');

    await page.setInputFiles(
      'input[type="file"]',
      'fixtures/files/sample.txt'
    );

    await page.getByRole('button').click();

    await expect(page.locator('body'))
      .toContainText('sample.txt');
  });

  test('EX16-A Add Remove Elements', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/add-remove-elements');

    const addBtn = page.getByRole('button', { name: 'Add Element' });

    await addBtn.click();
    await addBtn.click();
    await addBtn.click();

    await expect(page.locator('.added-manually'))
      .toHaveCount(3);

    await page.locator('.added-manually').first().click();

    await expect(page.locator('.added-manually'))
      .toHaveCount(2);
  });

  test('EX29-A JavaScript Alert', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/js-dialogs');

    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      await dialog.accept();
    });

    await page.getByRole('button', { name: /Alert/i }).click();
  });

  test('EX34-A Checkboxes', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/checkboxes');

    const checkbox = page.locator('input[type="checkbox"]').first();

    await checkbox.check();

    await expect(checkbox).toBeChecked();
  });

  test('EX38-A Dropdown', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/dropdown');

    const dropdown = page.locator('#dropdown');

    await dropdown.selectOption('1');

    await expect(dropdown).toHaveValue('1');
  });

  test('EX41-A Horizontal Slider', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/horizontal-slider');

    const slider = page.locator('input[type="range"]');

    await slider.focus();

    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');

    await expect(slider).toBeVisible();
  });

  test('EX45-A Multiple Windows', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/windows');

    const popupPromise = page.waitForEvent('popup');

    await page.getByRole('link').click();

    const popup = await popupPromise;

    await expect(popup).toHaveURL(/windows/);

    await popup.close();
  });

  test('EX49-A Dynamic Controls', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/dynamic-controls');

    await page.getByRole('button', { name: 'Remove' }).click();

    await expect(page.locator('#message'))
      .toContainText('removed');
  });

  test('EX50-A Dynamic Loading Example 1', async ({ page }) => {
    await page.goto(
      'https://practice.expandtesting.com/dynamic-loading/1'
    );

    await page.getByRole('button', { name: 'Start' }).click();

    await expect(page.locator('#finish'))
      .toContainText('Hello World!');
  });

});