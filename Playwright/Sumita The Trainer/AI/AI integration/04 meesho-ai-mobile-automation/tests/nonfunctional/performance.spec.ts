import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';

test('captures lightweight navigation performance signals', async ({ page }, testInfo) => {
  const home = new HomePage(page);
  const started = Date.now();
  await home.open('/');
  const elapsedMs = Date.now() - started;

  const timing = await page.evaluate(() => {
    const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    return entry ? {
      domContentLoadedMs: Math.round(entry.domContentLoadedEventEnd),
      loadEventMs: Math.round(entry.loadEventEnd),
      transferSize: entry.transferSize
    } : null;
  });

  await testInfo.attach('performance-signals.json', {
    body: Buffer.from(JSON.stringify({ elapsedMs, timing }, null, 2)),
    contentType: 'application/json'
  });

  expect(elapsedMs).toBeLessThan(45_000);
});
