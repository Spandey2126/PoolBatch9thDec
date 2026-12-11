import type { Locator, Page } from '@playwright/test';

/** Encapsulates the iframe and popup flows in the frames-and-windows demo. */
export class FramesAndWindowsPage {
    readonly iframeTab: Locator;
    readonly newWindowTab: Locator;
    readonly iframe: ReturnType<Page['frameLocator']>;
    readonly newWindowLink: Locator;

    constructor(private readonly page: Page) {
        this.iframeTab = page.getByRole('tab', { name: 'iFrame' });
        this.newWindowTab = page.getByRole('tab', { name: 'Open New Window' });
        this.iframe = page.frameLocator('iframe').first();
        this.newWindowLink = page.getByRole('link', { name: 'Click Here' });
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/frames-and-windows/');
    }

    async openIframeTab(): Promise<void> {
        await this.iframeTab.click();
    }

    async openNewWindowTab(): Promise<void> {
        await this.newWindowTab.click();
    }

    async openWindow(): Promise<Page> {
        const popupPromise = this.page.context().waitForEvent('page');
        await this.newWindowLink.click();
        const popup = await popupPromise;
        await popup.waitForLoadState();
        return popup;
    }
}
