import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Upload Image', async ({ page }) => {

    test.setTimeout(90000);

    const response = await page.goto('https://www.globalsqa.com/angularJs-protractor/UploadImage/', { waitUntil: 'domcontentloaded' });
    expect(response?.ok(), `Site returned HTTP ${response?.status()}`).toBe(true);

    const fileInput = page.locator('input[type="file"]');
    const noImageText = page.getByText('No image choosed');
    const preview = page.locator('img[ng-src]');
    const progress = page.locator('progress');

    // A tiny valid PNG built in memory, so no file is needed on disk

    const png = Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
        'base64'
    );

    // Before upload, no image is chosen

    await expect(fileInput).toBeVisible();
    await expect(noImageText).toBeVisible();
    await expect(progress).toBeVisible();
    await page.waitForTimeout(3000);

    // Choose an image

    await fileInput.setInputFiles({ name: 'test-image.png', mimeType: 'image/png', buffer: png });
    await page.waitForTimeout(3000);

    // The message disappears and the preview image loads

    await expect(noImageText).toBeHidden();
    await expect(preview).toHaveAttribute('src', /.+/);
    await expect.poll(() => preview.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await page.waitForTimeout(3000);

    // Choose a different image, the preview must change

    const oldSrc = await preview.getAttribute('src');
    const png2 = Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
        'base64'
    );
    await fileInput.setInputFiles({ name: 'test-image-2.png', mimeType: 'image/png', buffer: png2 });
    await expect.poll(() => preview.getAttribute('src')).not.toBe(oldSrc);
    await page.waitForTimeout(3000);
})