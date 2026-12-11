import type { Locator, Page } from '@playwright/test';

/** Encapsulates the hover target and tooltip in the tooltip demo. */
export class TooltipPage {
    readonly target: Locator;
    readonly tooltip: Locator;

    constructor(private readonly page: Page) {
        const frame = page.frameLocator('iframe.demo-frame').first();
        this.target = frame.getByText('Vienna, Austria');
        this.tooltip = frame.locator('.ui-tooltip');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/tooltip/');
    }

    async hoverTarget(): Promise<void> {
        await this.target.hover();
    }

    async movePointerAway(): Promise<void> {
        await this.page.mouse.move(0, 0);
    }
}
