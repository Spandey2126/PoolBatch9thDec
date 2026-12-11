import { expect, type Locator, type Page } from '@playwright/test';

export class SamplePage {
  constructor(private readonly page: Page) {}

  readonly form = this.page.locator('form').first();

  async goto(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL(/globalsqa\.com\/samplepagetest/i);
  }

  fieldByLabelOrName(label: RegExp, names: string[]): Locator {
    const byLabel = this.page.getByLabel(label).first();
    const selectors = names.map((name) => `[name="${name}"], #${name}`).join(', ');
    return byLabel.or(this.page.locator(selectors).first()).first();
  }

  nameInput(): Locator {
    return this.fieldByLabelOrName(/name/i, ['g2599-name', 'name']);
  }

  emailInput(): Locator {
    return this.fieldByLabelOrName(/email/i, ['g2599-email', 'email']);
  }

  websiteInput(): Locator {
    return this.fieldByLabelOrName(/website/i, ['g2599-website', 'website']);
  }

  commentsInput(): Locator {
    return this.page.getByLabel(/comment/i).or(this.page.locator('textarea')).first();
  }

  submitButton(): Locator {
    return this.page.getByRole('button', { name: /submit/i }).or(this.page.locator('input[type="submit"]')).first();
  }
}
