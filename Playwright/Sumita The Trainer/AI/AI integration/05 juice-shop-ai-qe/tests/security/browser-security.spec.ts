import { test, expect } from '@playwright/test';
import { requireSafeTarget } from '../../src/utils/env';

test('page has no active mixed-content requests', async ({ page, baseURL }) => {
  requireSafeTarget(baseURL!);
  const insecureRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().startsWith('http://')) insecureRequests.push(request.url());
  });
  await page.goto('/#/', { waitUntil: 'networkidle' });
  expect(insecureRequests, `HTTP resources: ${insecureRequests.join(', ')}`).toEqual([]);
});

test('application cookies are reviewed for basic flags', async ({ page, context, baseURL }) => {
  requireSafeTarget(baseURL!);
  await page.goto('/#/');
  const cookies = await context.cookies();
  const sensitiveCookies = cookies.filter((cookie) => /token|session|auth/i.test(cookie.name));
  for (const cookie of sensitiveCookies) {
    expect(cookie.secure, `${cookie.name} should be Secure`).toBeTruthy();
    expect(cookie.sameSite, `${cookie.name} should define SameSite`).not.toBe('None');
  }
});
