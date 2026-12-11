import type { Locator, Page } from '@playwright/test';

/** Encapsulates the numeric input and step controls in the spinner demo. */
export class SpinnerPage {
    readonly input: Locator;
    readonly incrementButton: Locator;
    readonly decrementButton: Locator;

    constructor(private readonly page: Page) {
        this.input = page.locator('#spinner');
        this.incrementButton = page.getByRole('button', { name: '▲' });
        this.decrementButton = page.getByRole('button', { name: '▼' });
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/spinner/');
    }

    async setValue(value: string): Promise<void> {
        await this.input.fill(value);
    }

    async increment(): Promise<void> {
        await this.incrementButton.click();
    }

    async decrement(): Promise<void> {
        await this.decrementButton.click();
    }
}
