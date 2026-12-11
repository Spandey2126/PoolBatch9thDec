import type { Locator, Page } from '@playwright/test';

/** Provides normalized pointer movement for the range-slider demo. */
export class SliderPage {
    readonly sliderHandle: Locator;
    readonly sliderTrack: Locator;
    readonly sliderValue: Locator;

    constructor(private readonly page: Page) {
        const frame = page.frameLocator('iframe.demo-frame[src*="range.html"]');

        this.sliderHandle = frame.locator('.ui-slider-handle').first();
        this.sliderTrack = frame.locator('#slider-range');
        this.sliderValue = frame.locator('#amount');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/sliders/');
        await this.page.getByRole('tab', { name: 'Range' }).click();
    }

    async moveTo(position: number): Promise<void> {
        if (!Number.isFinite(position) || position < 0 || position > 1) {
            throw new RangeError('Slider position must be between 0 and 1.');
        }

        // Position is normalized across the track: 0 is minimum and 1 is maximum.
        const [trackBox, handleBox] = await Promise.all([
            this.sliderTrack.boundingBox(),
            this.sliderHandle.boundingBox()
        ]);

        if (!trackBox || !handleBox) {
            throw new Error('Unable to determine the slider track and handle positions.');
        }

        const startX = handleBox.x + handleBox.width / 2;
        const startY = handleBox.y + handleBox.height / 2;
        const targetX = trackBox.x + Math.max(1, Math.min(trackBox.width - 1, trackBox.width * position));
        const targetY = trackBox.y + trackBox.height / 2;

        await this.page.mouse.move(startX, startY);
        await this.page.mouse.down();
        try {
            await this.page.mouse.move(targetX, targetY);
        } finally {
            await this.page.mouse.up();
        }
    }
}
