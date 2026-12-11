import { test, expect } from '@playwright/test';
import {
  AbTestingPage,
  AboutPage,
  DisappearingElementsPage,
  EntryAdPage,
  ExitIntentPage,
  FloatingMenuPage,
  HomePage,
  RedirectPage,
} from '../../pages/navigation.page';

test('EX33-A - Verify A/B testing variant', async ({ page }) => {

  // Open A/B Testing page
  const abTestingPage = new AbTestingPage(page);
  await abTestingPage.open();

  // Verify heading exists
  await expect(abTestingPage.heading)
    .toBeVisible();

});

test('EX33-B - Verify variant handling after refresh', async ({ page }) => {

  // Open A/B Testing page
  const abTestingPage = new AbTestingPage(page);
  await abTestingPage.open();

  const headingBefore =
    await abTestingPage.heading.textContent();

  // Refresh page
  await abTestingPage.reload();

  const headingAfter =
    await abTestingPage.heading.textContent();

  // Verify page still accessible
  expect(headingAfter).toBeTruthy();

});

test('EX37-A - Verify disappearing elements', async ({ page }) => {

  // Open Disappearing Elements page
  const disappearingElementsPage = new DisappearingElementsPage(page);
  await disappearingElementsPage.open();

  // Verify Home link exists
  await expect(
    disappearingElementsPage.homeLink
  ).toBeVisible();

});

test('EX37-B - Verify disappearing elements across reloads', async ({ page }) => {

  // Open Disappearing Elements page
  const disappearingElementsPage = new DisappearingElementsPage(page);
  await disappearingElementsPage.open();

  // Refresh page
  await disappearingElementsPage.reload();

  // Verify navigation still present
  await expect(
    disappearingElementsPage.homeLink
  ).toBeVisible();

});

test('EX39-A - Verify redirect navigation', async ({ page }) => {

  // Open Redirect page
  const redirectPage = new RedirectPage(page);
  await redirectPage.open();

  // Click redirect link
  await redirectPage.followRedirect();

  // Verify URL changed
  await expect(page).not.toHaveURL(/redirector/);

});

test('EX39-B - Verify redirect after browser back', async ({ page }) => {

  // Open Redirect page
  const redirectPage = new RedirectPage(page);
  await redirectPage.open();

  await redirectPage.followRedirect();

  // Navigate back
  await redirectPage.goBack();

  // Verify original page displayed
  await expect(page).toHaveURL(/redirector/);

});

test('EX43-A - Verify floating menu visibility', async ({ page }) => {

  // Open Floating Menu page
  const floatingMenuPage = new FloatingMenuPage(page);
  await floatingMenuPage.open();

  // Verify menu visible
  await expect(
    floatingMenuPage.menu
  ).toBeVisible();

});

test('EX43-B - Verify floating menu functionality', async ({ page }) => {

  // Open Floating Menu page
  const floatingMenuPage = new FloatingMenuPage(page);
  await floatingMenuPage.open();

  // Scroll page
  await floatingMenuPage.scrollDown();

  // Verify floating menu still visible
  await expect(
    floatingMenuPage.menu
  ).toBeVisible();

});

test('EX54-A - Verify entry ad modal', async ({ page }) => {

  // Open Entry Ad page
  const entryAdPage = new EntryAdPage(page);
  await entryAdPage.open();

  // Verify modal displayed
  await expect(
    entryAdPage.modal
  ).toBeVisible();

});

test('EX54-B - Verify entry ad session behavior', async ({ page }) => {

  // Open Entry Ad page
  const entryAdPage = new EntryAdPage(page);
  await entryAdPage.open();

  // Close modal
  await entryAdPage.closeModal();

  // Verify modal closed
  await expect(
    entryAdPage.modal
  ).toBeHidden();

});

test('EX55-A - Verify exit intent modal', async ({ page }) => {

  // Open Exit Intent page
  const exitIntentPage = new ExitIntentPage(page);
  await exitIntentPage.open();

  // Move cursor outside page boundary
  await exitIntentPage.trigger();

  // Verify modal displayed
  await expect(
    exitIntentPage.modal
  ).toBeVisible();

});

test('EX55-B - Verify repeated exit intent behavior', async ({ page }) => {

  // Open Exit Intent page
  const exitIntentPage = new ExitIntentPage(page);
  await exitIntentPage.open();

  // Trigger modal
  await exitIntentPage.trigger();

  // Close modal
  await exitIntentPage.closeModal();

  // Trigger again
  await exitIntentPage.trigger();

  // Verify page still functional
  await expect(exitIntentPage.body)
    .toBeVisible();

});

test('EX68-A - Verify About page content', async ({ page }) => {

  // Open About page
  const aboutPage = new AboutPage(page);
  await aboutPage.open();

  // Verify page content
  await expect(aboutPage.body)
    .toContainText('About');

});

test('EX68-B - Verify About page navigation', async ({ page }) => {

  // Open Home page
  const homePage = new HomePage(page);
  await homePage.open();

  // Navigate to About page
  await homePage.navigateToAbout();

  // Verify About page opened
  await expect(page).toHaveURL(/about/);

});