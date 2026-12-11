import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';

test.describe('Meesho mobile web - home', () => {
  test('loads in a mobile viewport without horizontal overflow', async ({ page }) => {
    const home = new HomePage(page);
    await home.open('/');
    await home.dismissOptionalPopups();
    await home.verifyLoaded();

    const viewport = page.viewportSize();
    expect(viewport).not.toBeNull();
    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 2);
  });

  test('contains at least one accessible navigation landmark', async ({ page }) => {
    const home = new HomePage(page);
    await home.open('/');
    const landmarks = page.locator('nav, [role="navigation"], header');
    await expect(landmarks.first()).toBeVisible();
  });
});
