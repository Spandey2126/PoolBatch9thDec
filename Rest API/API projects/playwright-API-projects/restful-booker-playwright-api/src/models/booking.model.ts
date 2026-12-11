import { z } from 'zod';

export const bookingDatesSchema = z.object({
  checkin: z.string(),
  checkout: z.string()
});

export const bookingSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: bookingDatesSchema,
  additionalneeds: z.string().optional()
});

export const createBookingResponseSchema = z.object({
  bookingid: z.number().int().positive(),
  booking: bookingSchema
});

export const bookingIdSchema = z.object({
  bookingid: z.number().int().positive()
});

export const bookingIdListSchema = z.array(bookingIdSchema);

export const authTokenSchema = z.object({
  token: z.string().min(1)
});

export const authErrorSchema = z.object({
  reason: z.string().min(1)
});

export type Booking = z.infer<typeof bookingSchema>;
export type CreateBookingResponse = z.infer<typeof createBookingResponseSchema>;
export type BookingId = z.infer<typeof bookingIdSchema>;
export type AuthToken = z.infer<typeof authTokenSchema>;
export type AuthError = z.infer<typeof authErrorSchema>;

export type BookingPatch = Partial<
  Omit<Booking, 'bookingdates'> & {
    bookingdates: Partial<Booking['bookingdates']>;
  }
>;
