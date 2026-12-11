import { test, expect } from '@playwright/test';
import { StatusCodesPage } from '../../pages/data-tables.page';

test('EX52-A - Verify status code pages', async ({ page }) => {

  // Open Status Codes page
  const statusCodesPage = new StatusCodesPage(page);
  await statusCodesPage.open();

  const statusCodes = ['200', '301', '404', '500'];

  for (const code of statusCodes) {

    // Open status code page
    await statusCodesPage.openStatus(code);

    // Verify URL contains status code
    await expect(statusCodesPage.url()).toMatch(new RegExp(code));

    // Verify page content contains status code
    await expect(statusCodesPage.body)
      .toContainText(code);

    // Navigate back to Status Codes page
    await statusCodesPage.goBack();

  }

});

test('EX52-B - Verify navigation among status code pages', async ({ page }) => {

  // Open Status Codes page
  const statusCodesPage = new StatusCodesPage(page);
  await statusCodesPage.open();

  // Navigate to 200 page
  await statusCodesPage.openStatus('200');

  await expect(statusCodesPage.url()).toMatch(/200/);

  // Navigate back
  await statusCodesPage.goBack();

  // Navigate to 404 page
  await statusCodesPage.openStatus('404');

  await expect(statusCodesPage.url()).toMatch(/404/);

  // Navigate back
  await statusCodesPage.goBack();

  // Navigate to 500 page
  await statusCodesPage.openStatus('500');

  await expect(statusCodesPage.url()).toMatch(/500/);

});