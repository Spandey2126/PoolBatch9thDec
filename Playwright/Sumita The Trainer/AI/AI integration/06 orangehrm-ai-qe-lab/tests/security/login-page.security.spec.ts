import { expect, test } from '@playwright/test';
import { env } from '../../src/config/env';

const recommendedHeaders = [
  'content-security-policy',
  'x-content-type-options',
  'referrer-policy',
  'permissions-policy'
];

test.describe('Passive security checks - OrangeHRM login page', () => {
  test('HTTPS is enforced and certificate is accepted', async ({ page }) => {
    const response = await page.goto(env.LOGIN_PATH);
    expect(response?.url()).toMatch(/^https:\/\//);
    expect(response?.status()).toBe(200);
  });

  test('security headers are reported and minimum controls are present', async ({ request }) => {
    const response = await request.get(env.LOGIN_PATH);
    const headers = response.headers();
    const report = Object.fromEntries(recommendedHeaders.map(name => [name, headers[name] ?? 'MISSING']));
    console.table(report);

    const clickjackingProtected = Boolean(headers['x-frame-options'] || headers['content-security-policy']?.includes('frame-ancestors'));
    if (env.SECURITY_ENFORCE_HEADERS === 'true') {
      expect(headers['x-content-type-options'], 'Missing X-Content-Type-Options').toBe('nosniff');
      expect(clickjackingProtected, 'Expected X-Frame-Options or CSP frame-ancestors').toBeTruthy();
    } else {
      console.log(`Audit mode: clickjacking protection present = ${clickjackingProtected}`);
    }
  });

  test('password field is masked and autocomplete is not dangerously permissive', async ({ page }) => {
    await page.goto(env.LOGIN_PATH);
    const password = page.locator('input[name="password"]');
    await expect(password).toHaveAttribute('type', 'password');
    const autocomplete = await password.getAttribute('autocomplete');
    expect(autocomplete).not.toBe('off');
  });

  test('session cookies received by browser use Secure when present', async ({ page, context }) => {
    await page.goto(env.LOGIN_PATH);
    const cookies = await context.cookies();
    for (const cookie of cookies) {
      if (cookie.name.toLowerCase().includes('session')) {
        expect(cookie.secure, `Session cookie ${cookie.name} should be Secure`).toBeTruthy();
      }
    }
  });

  test('login input does not reflect harmless HTML marker into the rendered page', async ({ page }) => {
    const marker = '<b data-qe-marker="safe">qe-marker</b>';
    await page.goto(env.LOGIN_PATH);
    await page.locator('input[name="username"]').fill(marker);
    await page.locator('input[name="password"]').fill('not-a-real-password');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('[data-qe-marker="safe"]')).toHaveCount(0);
  });
});
