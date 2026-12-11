import { test, expect } from '@playwright/test';
import { numberFromEnv, requireSafeTarget } from '../../src/utils/env';

test.describe('Performance baselines', () => {
  test('home page navigation stays within baseline', async ({ page, baseURL }) => {
    requireSafeTarget(baseURL!);
    const threshold = numberFromEnv('PERF_NAVIGATION_MS', 5000);
    const started = performance.now();
    const response = await page.goto('/#/', { waitUntil: 'domcontentloaded' });
    const elapsed = performance.now() - started;
    expect(response?.ok()).toBeTruthy();
    expect(elapsed, `Navigation took ${elapsed.toFixed(0)} ms`).toBeLessThan(threshold);
  });

  test('product search API stays within baseline', async ({ request, baseURL }) => {
    requireSafeTarget(baseURL!);
    const threshold = numberFromEnv('PERF_API_MS', 2500);
    const started = performance.now();
    const response = await request.get('/rest/products/search?q=apple');
    const elapsed = performance.now() - started;
    expect(response.ok()).toBeTruthy();
    expect(elapsed, `API response took ${elapsed.toFixed(0)} ms`).toBeLessThan(threshold);
  });

  test('small concurrent read-only burst succeeds', async ({ playwright, baseURL }) => {
    requireSafeTarget(baseURL!);
    const users = Math.min(numberFromEnv('PERF_CONCURRENT_USERS', 5), 10);
    const context = await playwright.request.newContext({ baseURL });
    const results = await Promise.all(
      Array.from({ length: users }, () => context.get('/rest/products/search?q=juice'))
    );
    expect(results.every((response) => response.ok())).toBeTruthy();
    await context.dispose();
  });
});
