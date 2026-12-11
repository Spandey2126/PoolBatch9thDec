import { test, expect } from '../src/fixtures/api.fixture';
import { buildBooking } from '../src/data/booking.factory';
import { bookingSchema, createBookingResponseSchema } from '../src/models/booking.model';
import { parseJsonResponse } from '../src/utils/response-parser';

test.describe.serial('Booking lifecycle', () => {
  test('@crud creates reads patches and deletes a booking', async ({ api, authToken }) => {
    const requestBody = buildBooking();

    const createResponse = await api.createBooking(requestBody);
    expect(createResponse.status()).toBe(200);
    const created = await parseJsonResponse(
      createResponse,
      createBookingResponseSchema,
      'Create booking'
    );
    expect(created.booking).toEqual(requestBody);

    const getResponse = await api.getBooking(created.bookingid);
    expect(getResponse.status()).toBe(200);
    const fetched = await parseJsonResponse(getResponse, bookingSchema, 'Get created booking');
    expect(fetched.firstname).toBe(requestBody.firstname);

    const patchResponse = await api.patchBooking(
      created.bookingid,
      { totalprice: 325, additionalneeds: 'Breakfast and late checkout' },
      authToken
    );
    expect(patchResponse.status()).toBe(200);
    const patched = await parseJsonResponse(patchResponse, bookingSchema, 'Patch booking');
    expect(patched.totalprice).toBe(325);
    expect(patched.additionalneeds).toBe('Breakfast and late checkout');

    const deleteResponse = await api.deleteBooking(created.bookingid, authToken);
    expect(deleteResponse.status()).toBe(201);

    const afterDeleteResponse = await api.getBooking(created.bookingid);
    expect(afterDeleteResponse.status()).toBe(404);
  });
});
