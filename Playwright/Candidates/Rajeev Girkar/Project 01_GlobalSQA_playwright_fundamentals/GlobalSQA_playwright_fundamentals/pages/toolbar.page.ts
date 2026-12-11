import type { Locator, Page } from '@playwright/test';

/** Provides access to supported controls in the toolbar demo. */
export class ToolbarPage {
    readonly toolbar: Locator;
    readonly buttons: Locator;

    constructor(private readonly page: Page) {
        const frame = page.frameLocator('iframe.demo-frame[src*="controlgroup/toolbar.html"]');
        this.toolbar = frame.locator('.toolbar');
        this.buttons = frame.locator('.toolbar button');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/toolbar/');
    }

    button(id: 'undo' | 'bold'): Locator {
        return this.toolbar.locator(`#${id}`);
    }

    async clickButton(id: 'undo' | 'bold'): Promise<void> {
        await this.button(id).click();
    }
}
