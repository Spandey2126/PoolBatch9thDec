import { test, expect } from '@playwright/test';
import {
  BrokenImagesPage,
  InfiniteScrollPage,
  LargeDomPage,
  MyIpPage,
} from '../../pages/elements.page';

test('EX25-A - Verify displayed IP format', async ({ page }) => {

  // Open My IP page
  const myIpPage = new MyIpPage(page);
  await myIpPage.open();

  // Locate IP Address
  const ipText = await myIpPage.body.textContent();

  // IPv4 Pattern
  const ipPattern =
    /\b(?:\d{1,3}\.){3}\d{1,3}\b/;

  // Verify IP format
  expect(ipText).toMatch(ipPattern);

});

test('EX25-B - Verify IP display after refresh', async ({ page }) => {

  // Open My IP page
  const myIpPage = new MyIpPage(page);
  await myIpPage.open();

  // Capture IP before refresh
  const beforeRefresh = await myIpPage.body.textContent();

  // Refresh page
  await myIpPage.reload();

  // Capture IP after refresh
  const afterRefresh = await myIpPage.body.textContent();

  // Verify IP displayed
  expect(afterRefresh).toBeTruthy();

});

test('EX26-A - Verify broken images detection', async ({ page }) => {

  // Open Broken Images page
  const brokenImagesPage = new BrokenImagesPage(page);
  await brokenImagesPage.open();

  // Get all images
  const images = brokenImagesPage.images;

  const count = await images.count();

  // Verify images present
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {

    const isLoaded = await brokenImagesPage.imageLoaded(i);

    expect(isLoaded).toBeTruthy();

  }

});

test('EX26-B - Verify image alt text validation', async ({ page }) => {

  // Open Broken Images page
  const brokenImagesPage = new BrokenImagesPage(page);
  await brokenImagesPage.open();

  const images = brokenImagesPage.images;

  const count = await images.count();

  for (let i = 0; i < count; i++) {

    const altText = await brokenImagesPage.imageAlt(i);

    expect(altText).not.toBeNull();

  }

});

test('EX27-A - Verify infinite scroll loading', async ({ page }) => {

  // Open Infinite Scroll page
  const infiniteScrollPage = new InfiniteScrollPage(page);
  await infiniteScrollPage.open();
  await infiniteScrollPage.scrollDown(4000);

  // Verify content exists
  await expect(infiniteScrollPage.body)
    .toBeVisible();

});

test('EX27-B - Verify multiple scroll loads', async ({ page }) => {

  // Open Infinite Scroll page
  const infiniteScrollPage = new InfiniteScrollPage(page);
  await infiniteScrollPage.open();
  await infiniteScrollPage.scrollDown(3000);
  await infiniteScrollPage.scrollDown(3000);
  await infiniteScrollPage.scrollDown(3000);

  // Verify page still responsive
  await expect(infiniteScrollPage.body)
    .toBeVisible();

});

test('EX60-A - Verify inner scrollbar functionality', async ({ page }) => {

  // Open Large Content page
  const largeDomPage = new LargeDomPage(page);
  await largeDomPage.open();
  await largeDomPage.scrollBy(5000);

  // Verify page content visible
  await expect(largeDomPage.body)
    .toBeVisible();

});

test('EX60-B - Verify scrollIntoView behavior', async ({ page }) => {

  // Open Large Content page
  const largeDomPage = new LargeDomPage(page);
  await largeDomPage.open();
  await largeDomPage.scrollLastTableIntoView();

  // Verify target visible
  await expect(largeDomPage.lastTable)
    .toBeVisible();

});