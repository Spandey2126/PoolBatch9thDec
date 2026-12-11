import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class SearchResultsPage extends BasePage {
  readonly productCandidates: Locator;

  constructor(page: Page) {
    super(page);
    this.productCandidates = page.locator(
      'a[href*="/s/p/"], a[href*="/product/"], [data-testid*="product" i], img[alt]'
    );
  }

  async verifyResults(term: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(encodeURIComponent(term).replace(/%20/g, '.*') + '|search', 'i'));
    await expect(this.page.locator('body')).toContainText(new RegExp(term, 'i'));
  }

  async openFirstSafeProduct(): Promise<void> {
    const links = this.page.locator('a[href*="/s/p/"], a[href*="/product/"]');
    await expect(links.first()).toBeVisible();
    await links.first().click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}
