import { test, expect } from '@playwright/test';
import { BasicAuthPage, DigestAuthPage } from '../../pages/authentication.page';

test('EX64-A - Verify Basic Authentication success', async ({ browser }) => {

  // Create authenticated browser context
  const context = await browser.newContext({
    httpCredentials: {
      username: 'admin',
      password: 'admin'
    }
  });

  const page = await context.newPage();

  // Open Basic Auth page
  const basicAuthPage = new BasicAuthPage(page);
  await basicAuthPage.open();

  // Verify successful authentication
  await expect(basicAuthPage.body)
    .toContainText('Congratulations');

  await context.close();

});

test('EX64-B - Verify Basic Authentication failure', async ({ browser }) => {

  // Create context with invalid credentials
  const context = await browser.newContext({
    httpCredentials: {
      username: 'invalid',
      password: 'invalid'
    }
  });

  const page = await context.newPage();

  // Navigate to Basic Auth page
  const response = await new BasicAuthPage(page).open();

  // Verify authentication fails
  expect(response?.status()).toBeGreaterThanOrEqual(401);

  await context.close();

});

test('EX65-A - Verify Digest Authentication success', async ({ browser }) => {

  // Create authenticated browser context
  const context = await browser.newContext({
    httpCredentials: {
      username: 'admin',
      password: 'admin'
    }
  });

  const page = await context.newPage();

  // Open Digest Auth page
  const digestAuthPage = new DigestAuthPage(page);
  await digestAuthPage.open();

  // Verify authenticated page displayed
  await expect(digestAuthPage.body)
    .toBeVisible();

  await context.close();

});

test('EX65-B - Verify Digest Authentication failure', async ({ browser }) => {

  // Create context with invalid credentials
  const context = await browser.newContext({
    httpCredentials: {
      username: 'wrongUser',
      password: 'wrongPassword'
    }
  });

  const page = await context.newPage();

  // Attempt access
  const response = await new DigestAuthPage(page).open();

  // Verify authentication failure
  expect(response?.status()).toBeGreaterThanOrEqual(401);

  await context.close();

});