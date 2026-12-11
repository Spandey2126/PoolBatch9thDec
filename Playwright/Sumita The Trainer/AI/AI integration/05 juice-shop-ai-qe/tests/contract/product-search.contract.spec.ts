import { test, expect } from '@playwright/test';
import { ProductSearchResponseSchema } from '../../contracts/product-search.schema';
import { requireSafeTarget } from '../../src/utils/env';

test.describe('Product search API contract', () => {
  test('response matches the expected schema', async ({ request, baseURL }) => {
    requireSafeTarget(baseURL!);
    const response = await request.get('/rest/products/search?q=apple');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    const body: unknown = await response.json();
    const result = ProductSearchResponseSchema.safeParse(body);
    expect(result.success, result.success ? '' : JSON.stringify(result.error.format(), null, 2)).toBeTruthy();
  });

  test('empty search query still returns a stable envelope', async ({ request, baseURL }) => {
    requireSafeTarget(baseURL!);
    const response = await request.get('/rest/products/search?q=');
    expect(response.status()).toBe(200);
    const body: unknown = await response.json();
    const result = ProductSearchResponseSchema.safeParse(body);
    expect(result.success).toBeTruthy();
  });
});
