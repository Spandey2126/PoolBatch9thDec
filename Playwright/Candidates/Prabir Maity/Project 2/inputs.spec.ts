// inputs.spec.ts
// Beginner-friendly Playwright test for https://practice.expandtesting.com/inputs

import { test, expect } from '@playwright/test';

// Use real Google Chrome (not Playwright's default Chromium)
test.use({ channel: 'chrome' });

test('fill all inputs and display them', async ({ page }) => {
  // 1. Open the page
  await page.goto('https://practice.expandtesting.com/inputs');

  // 2. Fill each input (ids taken from DevTools)
  await page.fill('#input-number', '123');
  await page.fill('#input-text', 'Hello Playwright');
  await page.fill('#input-password', 'MySecret@123');
  await page.fill('#input-date', '2026-11-01'); // date format: yyyy-mm-dd
  await page.waitForTimeout(5000); // Wait 5 seconds so you can see the filled fields
  // 3. Click "Display Inputs"
  await page.click('#btn-display-inputs');

  // Wait 3 seconds so you can see the result
  await page.waitForTimeout(5000);

  // 4. Check the result area shows our values
  const result = page.locator('#result');
  await expect(result).toContainText('123');
  await expect(result).toContainText('Hello Playwright');
  await expect(result).toContainText('2026-11-01');
  await page.waitForTimeout(5000); 
  await page.click('#btn-clear-inputs');
  await page.waitForTimeout(5000);
});

