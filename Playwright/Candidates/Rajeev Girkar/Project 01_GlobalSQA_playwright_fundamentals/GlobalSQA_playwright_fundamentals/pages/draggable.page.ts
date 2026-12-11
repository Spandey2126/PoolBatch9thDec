import type { Locator, Page } from '@playwright/test';

/** Encapsulates the draggable box and its pointer-based movement helpers. */
export class DraggablePage {
    readonly box: Locator;

    constructor(private readonly page: Page) {
        this.box = page.frameLocator('iframe').first().locator('#draggable');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/draggable/');
    }

    async dragBy(x: number, y: number): Promise<void> {
        await this.box.dragTo(this.box, { targetPosition: { x, y } });
    }

    async dragToPagePosition(x: number, y: number): Promise<void> {
        await this.box.hover();
        await this.page.mouse.down();
        try {
            await this.page.mouse.move(x, y);
        } finally {
            await this.page.mouse.up();
        }
    }
}
