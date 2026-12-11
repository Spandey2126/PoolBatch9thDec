import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for the username-and-password login form. */
export class LoginPage extends BasePage {
  protected readonly path = '/login';
  readonly username: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly flashMessage: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"]');
    this.flashMessage = page.locator('#flash');
    this.logoutButton = page.locator('#logout');
  }

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submitButton.click();
  }
}

/** Page object for the browser's HTTP Basic Authentication challenge. */
export class BasicAuthPage extends BasePage {
  protected readonly path = '/basic-auth';
}

/** Page object for the browser's HTTP Digest Authentication challenge. */
export class DigestAuthPage extends BasePage {
  protected readonly path = '/digest-auth';
}
