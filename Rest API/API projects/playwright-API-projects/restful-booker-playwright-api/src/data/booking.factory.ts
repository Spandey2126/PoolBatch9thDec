import type { Booking } from '../models/booking.model';

export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  const uniqueSuffix = Date.now().toString().slice(-7);

  return {
    firstname: `API${uniqueSuffix}`,
    lastname: 'Learner',
    totalprice: 250,
    depositpaid: true,
    bookingdates: {
      checkin: '2027-01-10',
      checkout: '2027-01-15'
    },
    additionalneeds: 'Breakfast',
    ...overrides
  };
}
