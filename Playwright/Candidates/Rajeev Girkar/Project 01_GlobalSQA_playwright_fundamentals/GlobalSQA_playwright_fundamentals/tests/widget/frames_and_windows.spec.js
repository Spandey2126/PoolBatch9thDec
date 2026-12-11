import { test, expect } from '@playwright/test';
import { FramesAndWindowsPage } from '../../pages/frames-and-windows.page';

test.beforeEach(async ({ page }) => {
    await new FramesAndWindowsPage(page).goto();
});

// Switching tabs should expose the embedded frame's document.
test('FW-01 Verify iframe loads successfully', async ({ page }) => {
    const framesPage = new FramesAndWindowsPage(page);

    await framesPage.openIframeTab();

    await expect(framesPage.iframe.locator('body')).toBeVisible();
});

// Content inside the frame should be reachable through the frame locator.
test('FW-02 Verify interaction inside iframe', async ({ page }) => {
    const framesPage = new FramesAndWindowsPage(page);

    await framesPage.openIframeTab();

    await expect(framesPage.iframe.getByText('Selenium Online Training')).toBeVisible();
});

// The new-window flow should return a separate Playwright page.
test('FW-03 Verify new window opens', async ({ page }) => {
    const framesPage = new FramesAndWindowsPage(page);

    await framesPage.openNewWindowTab();
    const newPage = await framesPage.openWindow();

    expect(newPage).toBeTruthy();
});

// The popup should navigate to the sample form page.
test('FW-04 Verify switch to new window', async ({ page }) => {
    const framesPage = new FramesAndWindowsPage(page);

    await framesPage.openNewWindowTab();
    const newPage = await framesPage.openWindow();

    await expect(newPage).toHaveURL(/samplepagetest/);
});

// The opened popup should have the expected sample-page title.
test('FW-05 Verify window title validation', async ({ page }) => {
    const framesPage = new FramesAndWindowsPage(page);

    await framesPage.openNewWindowTab();
    const newPage = await framesPage.openWindow();

    await expect(newPage).toHaveTitle(/Sample/);
});
