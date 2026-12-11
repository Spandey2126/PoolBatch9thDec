import type { Locator, Page } from '@playwright/test';

/** Encapsulates the modal dialog controls used by the dialog-boxes demo. */
export class DialogBoxesPage {
    readonly frame: ReturnType<Page['frameLocator']>;

    constructor(private readonly page: Page) {
        this.frame = page.frameLocator('iframe.demo-frame[src*="modal-form.html"]');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/dialog-boxes/');
    }

    async openDialog(): Promise<void> {
        await this.frame.locator('#create-user').click();
    }

    async closeDialog(): Promise<void> {
        await this.closeButton.click();
    }

    get dialog(): Locator {
        return this.frame.locator('.ui-dialog');
    }

    get title(): Locator {
        return this.frame.locator('.ui-dialog-title');
    }

    get closeButton(): Locator {
        return this.frame.locator('.ui-dialog-titlebar-close');
    }

    get content(): Locator {
        return this.frame.locator('.ui-dialog-content');
    }
}
