import { test, expect } from '@playwright/test';
import { SamplePage } from '../../src/utils/form-helpers';

const threshold = Number(process.env.PERFORMANCE_THRESHOLD_MS || 8000);

test.describe('GlobalSQA sample form - non-functional', () => {
  test('loads within the configured performance threshold', async ({ page }) => {
    const start = Date.now();
    await new SamplePage(page).goto();
    const duration = Date.now() - start;
    test.info().annotations.push({ type: 'metric', description: `Navigation duration: ${duration} ms` });
    expect(duration).toBeLessThan(threshold);
  });

  test('uses HTTPS', async ({ page }) => {
    await new SamplePage(page).goto();
    expect(new URL(page.url()).protocol).toBe('https:');
  });

  test('has a meaningful page title', async ({ page }) => {
    await new SamplePage(page).goto();
    const title = (await page.title()).trim();
    expect(title.length).toBeGreaterThan(3);
  });

  test('does not emit critical browser console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await new SamplePage(page).goto();
    await page.waitForTimeout(1500);

    const critical = errors.filter((message) => !/favicon|third-party|cookie/i.test(message));
    expect(critical, `Console errors: ${critical.join('\n')}`).toEqual([]);
  });

  test('form remains accessible at mobile viewport width', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const sample = new SamplePage(page);
    await sample.goto();
    await expect(sample.form).toBeVisible();
    await expect(sample.submitButton()).toBeVisible();
  });

  test('interactive form controls can receive keyboard focus', async ({ page }) => {
    const sample = new SamplePage(page);
    await sample.goto();
    await sample.nameInput().focus();
    await expect(sample.nameInput()).toBeFocused();
    await page.keyboard.press('Tab');
    const activeTag = await page.evaluate(() => document.activeElement?.tagName || '');
    expect(activeTag.length).toBeGreaterThan(0);
  });

  test('tracks failed requests and server errors', async ({ page }) => {
    const failures: string[] = [];
    page.on('requestfailed', (request) => failures.push(`${request.method()} ${request.url()}`));
    page.on('response', (response) => {
      if (response.status() >= 500) failures.push(`${response.status()} ${response.url()}`);
    });

    await new SamplePage(page).goto();
    await page.waitForTimeout(1000);
    expect(failures, `Network failures: ${failures.join('\n')}`).toEqual([]);
  });
});
