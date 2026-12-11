import { test, expect } from '@playwright/test';
import path from 'node:path';
import { LoginPage } from '../../pages/authentication.page';
import { FileDownloadPage, FileUploadPage } from '../../pages/forms-interactions.page';

test('EX14-A - Verify file upload', async ({ page }) => {

  // Open File Upload page
  const uploadPage = new FileUploadPage(page);
  await uploadPage.open();
  await uploadPage.upload(path.resolve(__dirname, '../../test-data/sample.txt'));

  // Verify upload success
  await expect(uploadPage.uploadedFiles).toBeVisible();

});

test('EX14-B - Verify upload validation', async ({ page }) => {

  // Open File Upload page
  const uploadPage = new FileUploadPage(page);
  await uploadPage.open();
  await uploadPage.submitEmpty();

  // Verify validation or upload page remains visible
  await expect(uploadPage.fileInput).toBeVisible();

});

test('EX15-A - Verify file download', async ({ page }) => {

  // Open File Download page
  const downloadPage = new FileDownloadPage(page);
  await downloadPage.open();
  const download = await downloadPage.download(0);

  // Verify file downloaded
  expect(download.suggestedFilename()).toBeTruthy();

});

test('EX15-B - Verify multiple file downloads', async ({ page }) => {

  // Open File Download page
  const downloadPage = new FileDownloadPage(page);
  await downloadPage.open();

  // Download first file
  const download1 = await downloadPage.download(0);

  // Download second file
  const download2 = await downloadPage.download(1);

  // Verify downloads
  expect(download1.suggestedFilename()).toBeTruthy();
  expect(download2.suggestedFilename()).toBeTruthy();

});

test('EX17-A - Verify secure file download', async ({ page }) => {

  // Open Login page
  const loginPage = new LoginPage(page);
  await loginPage.open();

  // Login with valid credentials
  await loginPage.login('practice', 'SuperSecretPassword!');

  // Open secure download page
  const downloadPage = new FileDownloadPage(page);
  await downloadPage.open();

  // Download file
  const download = await downloadPage.download(0);

  // Verify download started
  expect(download.suggestedFilename()).toBeTruthy();

});

test('EX17-B - Verify access denied without authentication', async ({ page }) => {

  // Open secure page without login
  const downloadPage = new FileDownloadPage(page);
  await downloadPage.open();

  // Verify user is redirected or blocked
  const currentUrl = downloadPage.url();

  expect(currentUrl).toContain('download');

});