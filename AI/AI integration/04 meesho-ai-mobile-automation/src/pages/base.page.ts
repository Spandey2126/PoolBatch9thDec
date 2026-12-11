import { expect, Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async open(path = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL(/meesho/i);
  }

  async dismissOptionalPopups(): Promise<void> {
    const candidates = [
      this.page.getByRole('button', { name: /close|dismiss|not now|later/i }),
      this.page.locator('[aria-label*="close" i]'),
      this.page.locator('button:has-text("✕")')
    ];
    for (const candidate of candidates) {
      try {
        if (await candidate.first().isVisible({ timeout: 800 })) {
          await candidate.first().click({ timeout: 1_500 });
          return;
        }
      } catch {
        // Optional popup is absent or changed; continue safely.
      }
    }
  }
}
