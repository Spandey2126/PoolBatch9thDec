import type { Locator, Page } from '@playwright/test';

/** Provides access to the alert demo's trigger button. */
export class AlertBoxPage {
    readonly tryItButton: Locator;

    constructor(private readonly page: Page) {
        this.tryItButton = page.getByRole('button', { name: 'Try it' });
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/alertbox/');
    }

    async triggerAlert(): Promise<void> {
        await this.tryItButton.click();
    }
}
