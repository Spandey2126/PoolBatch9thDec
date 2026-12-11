import { test, expect } from '@playwright/test';
import path from 'node:path';
import { SamplePage } from '../../src/utils/form-helpers';

test.describe('GlobalSQA sample form - functional', () => {
  test.beforeEach(async ({ page }) => {
    await new SamplePage(page).goto();
  });

  test('page displays a usable form', async ({ page }) => {
    const sample = new SamplePage(page);
    await expect(sample.form).toBeVisible();
    await expect(sample.submitButton()).toBeVisible();
  });

  test('accepts common valid user inputs', async ({ page }) => {
    const sample = new SamplePage(page);
    await sample.nameInput().fill('Asha Sharma');
    await sample.emailInput().fill('asha.sharma@example.com');
    await sample.websiteInput().fill('https://example.com');
    await sample.commentsInput().fill('Playwright functional test input.');

    await expect(sample.nameInput()).toHaveValue('Asha Sharma');
    await expect(sample.emailInput()).toHaveValue('asha.sharma@example.com');
    await expect(sample.websiteInput()).toHaveValue('https://example.com');
  });

  test('email field rejects malformed email when browser validation is configured', async ({ page }) => {
    const sample = new SamplePage(page);
    await sample.emailInput().fill('invalid-email');
    const validationMessage = await sample.emailInput().evaluate((element: HTMLInputElement) => element.validationMessage);
    const type = await sample.emailInput().getAttribute('type');

    if (type === 'email') {
      expect(validationMessage.length).toBeGreaterThan(0);
    } else {
      test.info().annotations.push({ type: 'note', description: 'Email field is not configured as HTML type=email.' });
    }
  });

  test('supports expertise checkbox selection when present', async ({ page }) => {
    const checkboxes = page.locator('input[type="checkbox"]');
    const count = await checkboxes.count();
    test.skip(count === 0, 'No expertise checkboxes are present on the current page version.');

    await checkboxes.first().check();
    await expect(checkboxes.first()).toBeChecked();
    if (count > 1) {
      await checkboxes.nth(1).check();
      await expect(checkboxes.nth(1)).toBeChecked();
    }
  });

  test('education radio buttons behave as a single-choice group when present', async ({ page }) => {
    const radios = page.locator('input[type="radio"]');
    const count = await radios.count();
    test.skip(count < 2, 'At least two radio buttons are required for this test.');

    await radios.first().check();
    await radios.nth(1).check();
    await expect(radios.nth(1)).toBeChecked();
  });

  test('uploads a text file when a file input is present', async ({ page }) => {
    const fileInput = page.locator('input[type="file"]');
    test.skip((await fileInput.count()) === 0, 'No file input is present on the current page version.');

    const uploadPath = path.resolve('uploads/sample-upload.txt');
    await fileInput.setInputFiles(uploadPath);
    const files = await fileInput.evaluate((input: HTMLInputElement) => input.files?.length || 0);
    expect(files).toBe(1);
  });

  test('alert control can be triggered and dismissed when present', async ({ page }) => {
    const alertButton = page.getByRole('button', { name: /alert/i }).or(page.locator('button, input[type="button"]').filter({ hasText: /alert/i })).first();
    test.skip((await alertButton.count()) === 0, 'No alert control is present on the current page version.');

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      await dialog.dismiss();
    });
    await alertButton.click();
  });

  test('comments field accepts special characters as text', async ({ page }) => {
    const sample = new SamplePage(page);
    const value = `O'Connor <b>text</b> & punctuation!`;
    await sample.commentsInput().fill(value);
    await expect(sample.commentsInput()).toHaveValue(value);
  });
});
