import { test, expect } from '../src/fixtures/api.fixture';
import { parseTextResponse } from '../src/utils/response-parser';

test.describe('Service health', () => {
  test('@smoke GET ping returns the documented response', async ({ api }) => {
    const response = await api.healthCheck();

    expect(response.status()).toBe(201);
    expect(response.headers()['content-type']).toContain('text/plain');
    expect(await parseTextResponse(response)).toBe('Created');
  });
});
