import type { Locator, Page } from '@playwright/test';

/** Provides access to draggable gallery items and their trash drop target. */
export class DragAndDropPage {
    readonly galleryItems: Locator;
    readonly trash: Locator;

    constructor(private readonly page: Page) {
        const frame = page.frameLocator('iframe').first();
        this.galleryItems = frame.locator('#gallery li');
        this.trash = frame.locator('#trash');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/draganddrop/');
    }

    async dropFirstItem(): Promise<void> {
        await this.galleryItems.first().dragTo(this.trash);
    }
}
