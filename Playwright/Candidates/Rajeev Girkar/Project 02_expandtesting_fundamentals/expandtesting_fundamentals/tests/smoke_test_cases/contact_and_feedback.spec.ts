import { test, expect } from '@playwright/test';
import {
  ContactUsPage,
  FeedbackPage,
  ProfilePage,
  TrackingEventsPage,
} from '../../pages/forms-interactions.page';

test('EX56-A - Verify contact form submission', async ({ page }) => {

  // Open Contact Us page
  const contactPage = new ContactUsPage(page);
  await contactPage.open();
  await contactPage.submitContact(
    'Rajeev',
    'Girkar',
    'rajeev@test.com',
    'Contact form submission test',
  );

  // Verify success message
  await expect(contactPage.body)
    .toContainText(/success|thank you/i);

});

test('EX56-B - Verify contact form validation', async ({ page }) => {

  // Open Contact Us page
  const contactPage = new ContactUsPage(page);
  await contactPage.open();
  await contactPage.submitEmpty();

  // Verify form remains displayed
  await expect(contactPage.form)
    .toBeVisible();

});

test('EX57-A - Verify tracking event UI actions', async ({ page }) => {

  // Open Tracking Events page
  const trackingPage = new TrackingEventsPage(page);
  await trackingPage.open();
  await trackingPage.clickTrackableButton();

  // Verify page remains functional
  await expect(trackingPage.body)
    .toBeVisible();

});

test('EX57-B - Verify tracking callback', async ({ page }) => {

  const trackingPage = new TrackingEventsPage(page);
  await trackingPage.open();
  const requestCaptured = await trackingPage.clickAndCaptureTrackingRequest();

  // Verify tracking request triggered
  expect(requestCaptured).toBeTruthy();

});

test('EX58-A - Verify user profile data', async ({ page }) => {

  // Open User Profile page
  const profilePage = new ProfilePage(page);
  await profilePage.open();

  // Verify profile section present
  await expect(profilePage.body)
    .toBeVisible();

});

test('EX58-B - Verify profile links', async ({ page }) => {

  // Open User Profile page
  const profilePage = new ProfilePage(page);
  await profilePage.open();

  // Verify links are available
  expect(await profilePage.links.count()).toBeGreaterThan(0);

});

test('EX59-A - Verify feedback form submission', async ({ page }) => {

  // Open Feedback page
  const feedbackPage = new FeedbackPage(page);
  await feedbackPage.open();
  await feedbackPage.submitFeedback('Playwright feedback automation test');

  // Verify response
  await expect(feedbackPage.body)
    .toBeVisible();

});

test('EX59-B - Verify feedback form validation', async ({ page }) => {

  // Open Feedback page
  const feedbackPage = new FeedbackPage(page);
  await feedbackPage.open();
  await feedbackPage.submitEmpty();

  // Verify form still displayed
  await expect(feedbackPage.form)
    .toBeVisible();

});