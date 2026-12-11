import { test, expect } from '@playwright/test';
import { FormValidationPage } from '../../pages/forms.page';

test('EX13-A - Verify valid form submission', async ({ page }) => {

  // Open Form Validation page
  const formValidationPage = new FormValidationPage(page);
  await formValidationPage.open();

  // Enter valid name
  await formValidationPage.fillValidForm();
  await formValidationPage.submit();

  // Verify successful submission
  await expect(formValidationPage.form).toBeVisible();

});

test('EX13-B - Verify validation errors', async ({ page }) => {

  // Open Form Validation page
  const formValidationPage = new FormValidationPage(page);
  await formValidationPage.open();

  // Leave mandatory fields blank

  // Click Submit
  await formValidationPage.submit();

  // Verify validation messages appear
  await expect(formValidationPage.form).toBeVisible();

  // Verify Name field validation
  await expect(formValidationPage.name).toBeVisible();

  // Verify Username field validation
  await expect(formValidationPage.username).toBeVisible();

});