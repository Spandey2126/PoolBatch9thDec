import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginHeading: Locator;
  readonly errorMessage: Locator;
  readonly requiredMessages: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.loginHeading = page.getByRole('heading', { name: 'Login' });
    this.errorMessage = page.locator('.oxd-alert-content-text');
    this.requiredMessages = page.getByText('Required', { exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto('/web/index.php/auth/login');
    await expect(this.loginHeading).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertInvalidCredentials(message = 'Invalid credentials'): Promise<void> {
    await expect(this.errorMessage).toHaveText(message);
  }

  async assertRequiredValidationCount(expectedCount: number): Promise<void> {
    await expect(this.requiredMessages).toHaveCount(expectedCount);
  }
}
