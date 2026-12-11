import { test, expect } from '../src/fixtures/api.fixture';
import { authErrorSchema, authTokenSchema } from '../src/models/booking.model';
import { parseJsonResponse } from '../src/utils/response-parser';

test.describe('Authentication API', () => {
  test('@smoke creates a token with documented demo credentials', async ({ api }) => {
    const response = await api.createToken();
    const body = await parseJsonResponse(response, authTokenSchema, 'Valid authentication');

    expect(response.status()).toBe(200);
    expect(body.token).toMatch(/^[a-zA-Z0-9]+$/);
  });

  test('@negative reports bad credentials', async ({ api }) => {
    const response = await api.createToken('invalid-user', 'invalid-password');
    const body = await parseJsonResponse(response, authErrorSchema, 'Invalid authentication');

    expect(response.status()).toBe(200);
    expect(body.reason).toMatch(/bad credentials/i);
  });
});
