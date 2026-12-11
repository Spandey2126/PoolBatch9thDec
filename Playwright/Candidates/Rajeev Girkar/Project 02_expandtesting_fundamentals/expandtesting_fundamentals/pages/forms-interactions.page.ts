import type { Locator, Page, Request } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for submitting a contact-us form. */
export class ContactUsPage extends BasePage {
  protected readonly path = '/contact-us';
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly message: Locator;
  readonly submitButton: Locator;
  readonly form: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#email');
    this.message = page.locator('#message');
    this.submitButton = page.getByRole('button', { name: /submit/i });
    this.form = page.locator('form');
  }

  async submitContact(firstName: string, lastName: string, email: string, message: string): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.message.fill(message);
    await this.submitButton.click();
  }

  async submitEmpty(): Promise<void> {
    await this.submitButton.click();
  }
}

/** Page object for actions that emit browser tracking requests. */
export class TrackingEventsPage extends BasePage {
  protected readonly path = '/tracking-events';
  readonly firstButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstButton = page.getByRole('button').first();
  }

  async clickTrackableButton(): Promise<void> {
    await this.firstButton.click();
  }

  async clickAndCaptureTrackingRequest(): Promise<boolean> {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const request = new Promise<boolean>(resolve => {
      const onRequest = (observedRequest: Request) => {
        if (!observedRequest.url().includes('track')) return;
        if (timeout !== undefined) clearTimeout(timeout);
        this.page.off('request', onRequest);
        resolve(true);
      };
      // Attach the listener before clicking so a fast request cannot be missed.
      this.page.on('request', onRequest);
      timeout = setTimeout(() => {
        this.page.off('request', onRequest);
        resolve(false);
      }, 2000);
    });
    await this.clickTrackableButton();
    return request;
  }
}

/** Page object for inspecting links on the profile example page. */
export class ProfilePage extends BasePage {
  protected readonly path = '/profile';
  readonly links: Locator;

  constructor(page: Page) {
    super(page);
    this.links = page.locator('a');
  }
}

/** Page object for submitting feedback text. */
export class FeedbackPage extends BasePage {
  protected readonly path = '/feedback';
  readonly feedback: Locator;
  readonly submitButton: Locator;
  readonly form: Locator;

  constructor(page: Page) {
    super(page);
    this.feedback = page.locator('textarea');
    this.submitButton = page.getByRole('button', { name: /submit/i });
    this.form = page.locator('form');
  }

  async submitFeedback(text: string): Promise<void> {
    await this.feedback.fill(text);
    await this.submitButton.click();
  }

  async submitEmpty(): Promise<void> {
    await this.submitButton.click();
  }
}

/** Page object for selecting and submitting a file. */
export class FileUploadPage extends BasePage {
  protected readonly path = '/upload';
  readonly fileInput: Locator;
  readonly submitButton: Locator;
  readonly uploadedFiles: Locator;

  constructor(page: Page) {
    super(page);
    this.fileInput = page.locator('input[type="file"]');
    this.submitButton = page.locator('#fileSubmit');
    this.uploadedFiles = page.locator('#uploaded-files');
  }

  async upload(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
    await this.submitButton.click();
  }

  async submitEmpty(): Promise<void> {
    await this.submitButton.click();
  }
}

/** Page object for downloading files linked from the page. */
export class FileDownloadPage extends BasePage {
  protected readonly path = '/download';
  readonly links: Locator;

  constructor(page: Page) {
    super(page);
    this.links = page.locator('a');
  }

  async download(index: number) {
    // Start waiting before clicking because the download event can fire immediately.
    const downloadPromise = this.page.waitForEvent('download');
    await this.links.nth(index).click();
    return downloadPromise;
  }
}

/** Page object for interacting with the email and rich-text frames. */
export class IframePage extends BasePage {
  protected readonly path = '/iframe';
  readonly emailFrameBody: Locator;
  readonly editorBody: Locator;

  constructor(page: Page) {
    super(page);
    this.emailFrameBody = page.frameLocator('#email-subscribe').locator('body');
    this.editorBody = page.frameLocator('iframe[title="Rich Text Area"]').locator('body');
  }

  async editFrameText(text: string): Promise<void> {
    await this.editorBody.clear();
    await this.editorBody.fill(text);
  }
}

/** Page object for opening the page's link in a new browser window. */
export class WindowsPage extends BasePage {
  protected readonly path = '/windows';
  readonly link: Locator;

  constructor(page: Page) {
    super(page);
    this.link = page.getByRole('link');
  }

  async openPopup() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.link.click(),
    ]);
    return new PopupPage(popup);
  }
}

/** Page object representing the popup opened by WindowsPage. */
export class PopupPage extends BasePage {
  protected readonly path = '/';

  async close(): Promise<void> {
    await this.page.close();
  }
}

/** Page object that exposes equivalent global and form-scoped locators. */
export class LocatorStrategiesPage extends BasePage {
  protected readonly path = '/login';
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly form: Locator;
  readonly usernameLabel: Locator;
  readonly scopedUsername: Locator;
  readonly passwordLabel: Locator;
  readonly scopedLoginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator('#username');
    this.password = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.form = page.locator('form');
    this.usernameLabel = page.getByLabel('Username', { exact: true });
    this.scopedUsername = this.form.getByLabel('Username', { exact: true });
    this.passwordLabel = this.form.getByLabel('Password', { exact: true });
    this.scopedLoginButton = this.form.getByRole('button', { name: 'Login' });
  }
}

/** Page object for collecting console messages from the home page. */
export class HomePageDiagnostics extends BasePage {
  protected readonly path = '/';

  async captureConsole(): Promise<string[]> {
    const messages: string[] = [];
    this.page.on('console', message => messages.push(message.text()));
    await this.open();
    return messages;
  }

  async captureConsoleByType(): Promise<{ warnings: string[]; errors: string[] }> {
    const warnings: string[] = [];
    const errors: string[] = [];
    this.page.on('console', message => {
      if (message.type() === 'warning') warnings.push(message.text());
      if (message.type() === 'error') errors.push(message.text());
    });
    await this.open();
    return { warnings, errors };
  }
}

/** Page object for reading browser information from the home page. */
export class BrowserInfoPage extends BasePage {
  protected readonly path = '/';

  async userAgent(): Promise<string> {
    return this.page.evaluate(() => navigator.userAgent);
  }
}

/** Page object for the page that uses the browser's geolocation API. */
export class GeolocationPage extends BasePage {
  protected readonly path = '/geolocation';
}
