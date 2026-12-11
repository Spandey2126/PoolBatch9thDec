import { test as base, expect } from '@playwright/test';
import { RestfulBookerClient } from '../api/restful-booker.client';
import { authTokenSchema } from '../models/booking.model';
import { parseJsonResponse } from '../utils/response-parser';

type ApiFixtures = {
  api: RestfulBookerClient;
  authToken: string;
};

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    await use(new RestfulBookerClient(request));
  },

  authToken: async ({ api }, use) => {
    const response = await api.createToken();
    expect(response.status()).toBe(200);
    const body = await parseJsonResponse(response, authTokenSchema, 'Create auth token');
    await use(body.token);
  }
});

export { expect };
