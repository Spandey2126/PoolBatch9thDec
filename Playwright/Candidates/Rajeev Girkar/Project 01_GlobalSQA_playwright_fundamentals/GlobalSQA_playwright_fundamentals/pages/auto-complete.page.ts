import type { Locator, Page } from '@playwright/test';

/** Encapsulates search and suggestion selection in the auto-complete demo. */
export class AutoCompletePage {
    readonly input: Locator;
    readonly suggestions: Locator;

    constructor(private readonly page: Page) {
        const frame = page.frameLocator('iframe.demo-frame[src*="categories.html"]');
        this.input = frame.locator('#search');
        this.suggestions = frame.locator('.ui-autocomplete li');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/auto-complete/');
    }

    async search(value: string): Promise<void> {
        await this.input.fill(value);
    }

    async selectFirstSuggestion(): Promise<void> {
        await this.suggestions.first().click();
    }
}
