import { test, expect } from '@playwright/test';
import { requireSafeTarget } from '../../src/utils/env';

test.describe('Passive security checks', () => {
  test('HTTPS and key response headers are evaluated', async ({ request, baseURL }) => {
    requireSafeTarget(baseURL!);
    expect(new URL(baseURL!).protocol).toBe('https:');
    const response = await request.get('/');
    expect(response.ok()).toBeTruthy();
    const headers = response.headers();

    // These assertions intentionally highlight missing hardening controls as findings.
    expect(headers['x-content-type-options'], 'Missing X-Content-Type-Options').toBe('nosniff');
    expect(headers['content-security-policy'], 'Missing Content-Security-Policy').toBeTruthy();
    expect(headers['referrer-policy'], 'Missing Referrer-Policy').toBeTruthy();
  });

  test('API does not expose a wildcard credentialed CORS combination', async ({ request, baseURL }) => {
    requireSafeTarget(baseURL!);
    const response = await request.get('/rest/products/search?q=apple', {
      headers: { Origin: 'https://example.invalid' }
    });
    const headers = response.headers();
    const allowOrigin = headers['access-control-allow-origin'];
    const allowCredentials = headers['access-control-allow-credentials'];
    expect(!(allowOrigin === '*' && allowCredentials === 'true')).toBeTruthy();
  });

  test('404 response does not leak stack traces', async ({ request, baseURL }) => {
    requireSafeTarget(baseURL!);
    const response = await request.get('/this-safe-path-should-not-exist-ai-qe');
    expect([404, 200]).toContain(response.status());
    const text = await response.text();
    expect(text).not.toMatch(/at\s+\w+.*\(.+\.js:\d+:\d+\)/i);
    expect(text).not.toMatch(/node_modules|sequelize.*error|syntaxerror:/i);
  });
});
