import type { Locator, Page } from '@playwright/test';

/** Encapsulates navigation and controls for the accordion demo. */
export class AccordionPage {
    readonly headers: Locator;
    readonly contents: Locator;

    constructor(private readonly page: Page) {
        const frame = page.frameLocator('iframe.demo-frame').first();
        this.headers = frame.locator('.ui-accordion-header');
        this.contents = frame.locator('.ui-accordion-content');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/accordion-and-tabs/');
    }

    async toggleSection(index: number): Promise<void> {
        await this.headers.nth(index).click();
    }
}
