import { test, expect } from '../src/fixtures/api.fixture';
import { bookingIdListSchema } from '../src/models/booking.model';
import { parseJsonResponse } from '../src/utils/response-parser';

test.describe('Read booking API', () => {
  test('@smoke lists booking identifiers', async ({ api }) => {
    const response = await api.getBookingIds();
    const ids = await parseJsonResponse(response, bookingIdListSchema, 'List booking IDs');

    expect(response.status()).toBe(200);
    expect(Array.isArray(ids)).toBe(true);
  });

  test('@negative returns not found for a missing booking', async ({ api }) => {
    const response = await api.getBooking(2_147_483_647);

    expect(response.status()).toBe(404);
    expect((await response.text()).trim()).toBe('Not Found');
  });
});
