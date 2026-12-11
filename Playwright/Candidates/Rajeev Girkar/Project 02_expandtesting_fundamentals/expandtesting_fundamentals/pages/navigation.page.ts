import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for the A/B testing heading and reload behavior. */
export class AbTestingPage extends BasePage {
  protected readonly path = '/ab-testing';
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h1');
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }
}

/** Page object for links that may appear or disappear after a reload. */
export class DisappearingElementsPage extends BasePage {
  protected readonly path = '/disappearing-elements';
  readonly homeLink: Locator;

  constructor(page: Page) {
    super(page);
    this.homeLink = page.getByRole('link', { name: 'Home' });
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }
}

/** Page object for following and reversing a redirect. */
export class RedirectPage extends BasePage {
  protected readonly path = '/redirector';
  readonly redirectLink: Locator;

  constructor(page: Page) {
    super(page);
    this.redirectLink = page.getByRole('link');
  }

  async followRedirect(): Promise<void> {
    await this.redirectLink.click();
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }
}

/** Page object for verifying a menu remains available while scrolling. */
export class FloatingMenuPage extends BasePage {
  protected readonly path = '/floating-menu';
  readonly menu: Locator;

  constructor(page: Page) {
    super(page);
    this.menu = page.locator('#menu');
  }

  async scrollDown(): Promise<void> {
    await this.page.mouse.wheel(0, 2000);
  }
}

/** Page object for dismissing the site's entry advertisement. */
export class EntryAdPage extends BasePage {
  protected readonly path = '/entry-ad';
  readonly modal: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.modal = page.locator('.modal');
    this.closeButton = page.getByText('Close');
  }

  async closeModal(): Promise<void> {
    await this.closeButton.click();
  }
}

/** Page object for triggering and dismissing the exit-intent modal. */
export class ExitIntentPage extends BasePage {
  protected readonly path = '/exit-intent';
  readonly modal: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.modal = page.locator('.modal');
    this.closeButton = page.getByText('Close');
  }

  async trigger(): Promise<void> {
    await this.page.mouse.move(500, 0);
  }

  async closeModal(): Promise<void> {
    await this.closeButton.click();
  }
}

/** Page object for the site's informational About page. */
export class AboutPage extends BasePage {
  protected readonly path = '/about';
}

/** Page object for home-page navigation to the About page. */
export class HomePage extends BasePage {
  protected readonly path = '/';
  readonly aboutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.aboutLink = page.getByRole('link', { name: 'About', exact: true });
  }

  async navigateToAbout(): Promise<void> {
    await this.aboutLink.click();
  }
}
