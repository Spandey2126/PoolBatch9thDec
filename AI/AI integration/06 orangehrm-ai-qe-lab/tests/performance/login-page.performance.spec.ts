import { expect, test } from '@playwright/test';
import { env } from '../../src/config/env';
import { average, percentile } from '../../src/utils/statistics';

test.describe('Performance - OrangeHRM login page', () => {
  test('page timing remains within configurable thresholds', async ({ page }) => {
    const loadTimes: number[] = [];
    const ttfbTimes: number[] = [];
    const fcpTimes: number[] = [];

    for (let i = 0; i < env.PERF_ITERATIONS; i += 1) {
      await page.goto(env.LOGIN_PATH, { waitUntil: 'load' });
      const metrics = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        const fcp = performance.getEntriesByName('first-contentful-paint')[0];
        return {
          loadMs: nav.loadEventEnd - nav.startTime,
          ttfbMs: nav.responseStart - nav.requestStart,
          fcpMs: fcp?.startTime ?? 0
        };
      });
      loadTimes.push(metrics.loadMs);
      ttfbTimes.push(metrics.ttfbMs);
      if (metrics.fcpMs > 0) fcpTimes.push(metrics.fcpMs);
    }

    console.table({
      loadAverageMs: Math.round(average(loadTimes)),
      loadP95Ms: Math.round(percentile(loadTimes, 95)),
      ttfbP95Ms: Math.round(percentile(ttfbTimes, 95)),
      fcpP95Ms: fcpTimes.length ? Math.round(percentile(fcpTimes, 95)) : 'not captured'
    });

    expect(percentile(loadTimes, 95)).toBeLessThan(env.PERF_MAX_LOAD_MS);
    expect(percentile(ttfbTimes, 95)).toBeLessThan(env.PERF_MAX_TTFB_MS);
    if (fcpTimes.length) expect(percentile(fcpTimes, 95)).toBeLessThan(env.PERF_MAX_FCP_MS);
  });

  test('critical login assets do not fail', async ({ page }) => {
    const failed: string[] = [];
    page.on('response', response => {
      const type = response.request().resourceType();
      const critical = ['document', 'script', 'stylesheet', 'image', 'font'].includes(type);
      const sameOrigin = response.url().startsWith(env.BASE_URL);
      if (critical && sameOrigin && response.status() >= 400) failed.push(`${response.status()} ${type} ${response.url()}`);
    });
    await page.goto(env.LOGIN_PATH, { waitUntil: 'networkidle' });
    expect(failed, `Failed resources:\n${failed.join('\n')}`).toEqual([]);
  });
});
