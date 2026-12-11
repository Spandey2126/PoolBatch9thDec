import { test, expect } from '@playwright/test';
import { GeolocationPage } from '../../pages/forms-interactions.page';
import { JavaScriptHomePage } from '../../pages/elements.page';

test('EX20-A - Verify spies/stubs interaction examples', async ({ page }) => {

  const homePage = new JavaScriptHomePage(page);
  await homePage.open();
  const requestMade = await homePage.reloadAndCaptureRequest();

  // Verify request captured
  expect(requestMade).toBeTruthy();

});

test('EX20-B - Verify clock/time handling', async ({ page }) => {

  // Open page
  const homePage = new JavaScriptHomePage(page);
  await homePage.open();
  const currentTime = await homePage.currentYear();

  // Verify valid year returned
  expect(currentTime).toBeGreaterThan(2020);

});

test('EX40-A - Verify geolocation permission granted', async ({ browser }) => {

  // Create context with geolocation permission
  const context = await browser.newContext({
    geolocation: {
      latitude: 18.5204,
      longitude: 73.8567
    },
    permissions: ['geolocation']
  });

  const page = await context.newPage();
  const geolocationPage = new GeolocationPage(page);
  await geolocationPage.open();
  await expect(geolocationPage.body).toBeVisible();
  await context.close();
});
