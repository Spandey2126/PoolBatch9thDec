import type { Locator, Page, Response } from '@playwright/test';

const BASE_URL = 'https://practice.expandtesting.com';

/** Shared navigation and browser helpers for all practice-site page objects. */
export abstract class BasePage {
  readonly body: Locator;

  protected constructor(protected readonly page: Page) {
    this.body = page.locator('body');
  }

  protected abstract readonly path: string;

  async open(): Promise<Response | null> {
    return this.page.goto(`${BASE_URL}${this.path}`);
  }

  async reload(): Promise<Response | null> {
    return this.page.reload();
  }

  async title(): Promise<string> {
    return this.page.title();
  }

  url(): string {
    return this.page.url();
  }

  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  async scrollBy(distance: number): Promise<void> {
    await this.page.mouse.wheel(0, distance);
  }

}
