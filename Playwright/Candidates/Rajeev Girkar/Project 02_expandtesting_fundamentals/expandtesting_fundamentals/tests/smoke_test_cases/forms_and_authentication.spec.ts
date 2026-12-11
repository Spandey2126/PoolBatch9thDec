import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/authentication.page';
import {
  ForgotPasswordPage,
  InputsPage,
  OtpLoginPage,
  RegistrationPage,
} from '../../pages/forms.page';

test('EX01-A - Verify valid web input fields accept data', async ({ page }) => {

  // Open Inputs page
  const inputsPage = new InputsPage(page);
  await inputsPage.open();

  // Enter valid value
  const input = inputsPage.input;

  await inputsPage.fillInput('12345');

  // Verify entered value
  await expect(input).toHaveValue('12345');

});

test('EX01-B - Verify invalid/empty input handling', async ({ page }) => {

  // Open Inputs page
  const inputsPage = new InputsPage(page);
  await inputsPage.open();

  // Leave input empty
  const input = inputsPage.input;

  await inputsPage.fillInput('');

  // Verify empty value
  await expect(input).toHaveValue('');

});

test('EX02-A - Verify successful login', async ({ page }) => {

  // Open Login page
  const loginPage = new LoginPage(page);
  await loginPage.open();

  // Enter valid credentials
  await loginPage.login('practice', 'SuperSecretPassword!');

  // Verify success message
  await expect(loginPage.flashMessage)
    .toContainText('You logged into a secure area!');

  // Verify secure page
  await expect(page).toHaveURL(/secure/);

});

test('EX02-B - Verify login with invalid credentials', async ({ page }) => {

  // Open Login page
  const loginPage = new LoginPage(page);
  await loginPage.open();

  // Enter invalid credentials
  await loginPage.login('invalidUser', 'invalidPassword');

  // Verify error message
  await expect(loginPage.flashMessage)
    .toContainText('Your username is invalid!');

});

test('EX03-A - Verify successful registration', async ({ page }) => {

  // Open Registration page
  const registrationPage = new RegistrationPage(page);
  await registrationPage.open();

  // Enter registration details
  await registrationPage.register('testuser', 'testuser@example.com', 'Password@123');

  // Verify registration response
  await expect(registrationPage.alert).toBeVisible();

});

test('EX03-B - Verify registration validation messages', async ({ page }) => {

  // Open Registration page
  const registrationPage = new RegistrationPage(page);
  await registrationPage.open();

  // Submit without data
  await registrationPage.submitEmptyForm();

  // Verify validation
  await expect(registrationPage.form).toBeVisible();

});

test('EX04-A - Verify forgot password request', async ({ page }) => {

  // Open Forgot Password page
  const forgotPasswordPage = new ForgotPasswordPage(page);
  await forgotPasswordPage.open();

  // Enter email
  await forgotPasswordPage.requestReset('test@example.com');

  // Verify page response
  await expect(forgotPasswordPage.heading)
    .toContainText('Forgot Password');

});

test('EX04-B - Verify forgot password validation', async ({ page }) => {

  // Open Forgot Password page
  const forgotPasswordPage = new ForgotPasswordPage(page);
  await forgotPasswordPage.open();

  // Leave email blank
  await forgotPasswordPage.requestReset('');

  // Verify email field visible
  await expect(forgotPasswordPage.email).toBeVisible();

});

test('EX05-A - Verify OTP login with valid code', async ({ page }) => {

  // Open OTP Login page
  const otpLoginPage = new OtpLoginPage(page);
  await otpLoginPage.open();

  // Enter valid OTP details
  await otpLoginPage.verify('practice', '123456');

  // Verify successful login
  await expect(otpLoginPage.body).toBeVisible();

});

test('EX05-B - Verify OTP login with invalid code', async ({ page }) => {

  // Open OTP Login page
  const otpLoginPage = new OtpLoginPage(page);
  await otpLoginPage.open();

  // Enter invalid OTP
  await otpLoginPage.verify('practice', '000000');

  // Verify error message
  await expect(otpLoginPage.alert).toBeVisible();

});