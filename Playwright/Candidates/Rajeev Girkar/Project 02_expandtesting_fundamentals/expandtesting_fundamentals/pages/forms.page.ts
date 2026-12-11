import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for entering a value into the basic input example. */
export class InputsPage extends BasePage {
  protected readonly path = '/inputs';
  readonly input: Locator;

  constructor(page: Page) {
    super(page);
    this.input = page.locator('#input-number');
  }

  async fillInput(value: string): Promise<void> {
    await this.input.fill(value);
  }
}

/** Page object for account registration and its validation response. */
export class RegistrationPage extends BasePage {
  protected readonly path = '/register';
  readonly username: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly alert: Locator;
  readonly form: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#username');
    this.email = page.locator('#email');
    this.password = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"]');
    this.alert = page.locator('.alert');
    this.form = page.locator('form');
  }

  async register(username: string, email: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submitButton.click();
  }

  async submitEmptyForm(): Promise<void> {
    await this.submitButton.click();
  }
}

/** Page object for requesting a password-reset email. */
export class ForgotPasswordPage extends BasePage {
  protected readonly path = '/forgot-password';
  readonly email: Locator;
  readonly submitButton: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.email = page.locator('#email');
    this.submitButton = page.locator('button[type="submit"]');
    this.heading = page.locator('h1');
  }

  async requestReset(email: string): Promise<void> {
    await this.email.fill(email);
    await this.submitButton.click();
  }
}

/** Page object for submitting username and one-time-password credentials. */
export class OtpLoginPage extends BasePage {
  protected readonly path = '/otp-login';
  readonly username: Locator;
  readonly otp: Locator;
  readonly submitButton: Locator;
  readonly alert: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#username');
    this.otp = page.locator('#otp');
    this.submitButton = page.locator('button[type="submit"]');
    this.alert = page.locator('.alert');
  }

  async verify(username: string, otp: string): Promise<void> {
    await this.username.fill(username);
    await this.otp.fill(otp);
    await this.submitButton.click();
  }
}

/** Page object for the form that demonstrates native form validation. */
export class FormValidationPage extends BasePage {
  protected readonly path = '/form-validation';
  readonly name: Locator;
  readonly username: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly terms: Locator;
  readonly submitButton: Locator;
  readonly form: Locator;

  constructor(page: Page) {
    super(page);
    this.name = page.locator('#validationCustom01');
    this.username = page.locator('#validationCustomUsername');
    this.city = page.locator('#validationCustom03');
    this.state = page.locator('#validationCustom04');
    this.zipCode = page.locator('#validationCustom05');
    this.terms = page.locator('#invalidCheck');
    this.submitButton = page.getByRole('button', { name: 'Submit form' });
    this.form = page.locator('form');
  }

  async fillValidForm(): Promise<void> {
    await this.name.fill('Rajeev');
    await this.username.fill('rajeev123');
    await this.city.fill('Pune');
    await this.state.fill('Maharashtra');
    await this.zipCode.fill('411001');
    await this.terms.check();
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }
}
