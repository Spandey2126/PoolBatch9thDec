import { test, expect } from '@playwright/test';
import { FlakyPage, RandomNumberPage } from '../../pages/elements.page';

test('EX66-A - Verify random number generation', async ({ page }) => {

  // Open Random Number page
  const randomNumberPage = new RandomNumberPage(page);
  await randomNumberPage.open();

  // Capture generated number
  const randomNumber =
    await randomNumberPage.result.textContent();

  // Verify number exists
  expect(randomNumber).toBeTruthy();

  // Verify numeric value
  expect(Number(randomNumber)).not.toBeNaN();

});

test('EX66-B - Verify multiple random values', async ({ page }) => {

  // Open Random Number page
  const randomNumberPage = new RandomNumberPage(page);
  await randomNumberPage.open();

  // Capture first number
  const firstNumber =
    await randomNumberPage.result.textContent();

  // Refresh page
  await randomNumberPage.reload();

  // Capture second number
  const secondNumber =
    await randomNumberPage.result.textContent();

  // Verify numbers exist
  expect(firstNumber).toBeTruthy();
  expect(secondNumber).toBeTruthy();

});

test('EX67-A - Verify flaky page success flow', async ({ page }) => {

  // Open Flaky page
  const flakyPage = new FlakyPage(page);
  await flakyPage.open();

  // Retry click until button appears
  await expect(flakyPage.button).toBeVisible();

  // Click button
  await flakyPage.clickButton();

  // Verify page responds successfully
  await expect(flakyPage.body)
    .toBeVisible();

});

test('EX67-B - Verify flaky page reset behavior', async ({ page }) => {

  // Open Flaky page
  const flakyPage = new FlakyPage(page);
  await flakyPage.open();

  // Verify page loaded
  await expect(flakyPage.body)
    .toBeVisible();

  // Reload page
  await flakyPage.reload();

  // Verify page still functional
  await expect(flakyPage.body)
    .toBeVisible();

});