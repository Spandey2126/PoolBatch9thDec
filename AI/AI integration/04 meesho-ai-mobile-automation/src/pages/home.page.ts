import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator(
      'input[placeholder*="Search" i], input[aria-label*="Search" i], input[type="search"]'
    ).first();
  }

  async verifyLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(/meesho/i);
    await expect(this.page.locator('body')).toBeVisible();
  }

  async search(term: string): Promise<void> {
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }
}
