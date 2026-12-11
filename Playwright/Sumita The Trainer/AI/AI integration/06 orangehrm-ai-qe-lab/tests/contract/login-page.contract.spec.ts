import { expect, test } from '@playwright/test';
import { env } from '../../src/config/env';

test.describe('Contract - OrangeHRM login route', () => {
  test('HTTP response contract is stable', async ({ request }) => {
    const response = await request.get(env.LOGIN_PATH);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
    const body = await response.text();
    expect(body).toContain('<html');
    expect(body).toMatch(/OrangeHRM/i);
  });

  test('DOM contract exposes required login controls', async ({ page }) => {
    await page.goto(env.LOGIN_PATH);
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    await expect(page).toHaveTitle(/OrangeHRM/i);
  });

  test('unsupported route does not return a successful login document', async ({ request }) => {
    const response = await request.get('/web/index.php/auth/route-that-should-not-exist');
    expect([301, 302, 404]).toContain(response.status());
  });
});
