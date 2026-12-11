import type { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '../config/env';
import type { Booking, BookingPatch } from '../models/booking.model';

export class RestfulBookerClient {
  constructor(private readonly request: APIRequestContext) {}

  healthCheck(): Promise<APIResponse> {
    return this.request.get('/ping', { timeout: env.timeoutMs });
  }

  createToken(username = env.username, password = env.password): Promise<APIResponse> {
    return this.request.post('/auth', {
      data: { username, password },
      headers: { 'Content-Type': 'application/json' },
      timeout: env.timeoutMs
    });
  }

  getBookingIds(filters: { firstname?: string; lastname?: string; checkin?: string; checkout?: string } = {}): Promise<APIResponse> {
    return this.request.get('/booking', {
      params: filters,
      timeout: env.timeoutMs
    });
  }

  getBooking(bookingId: number): Promise<APIResponse> {
    return this.request.get(`/booking/${bookingId}`, { timeout: env.timeoutMs });
  }

  createBooking(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', {
      data: booking,
      headers: { 'Content-Type': 'application/json' },
      timeout: env.timeoutMs
    });
  }

  updateBooking(bookingId: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${bookingId}`, {
      data: booking,
      headers: this.authHeaders(token),
      timeout: env.timeoutMs
    });
  }

  patchBooking(bookingId: number, patch: BookingPatch, token: string): Promise<APIResponse> {
    return this.request.patch(`/booking/${bookingId}`, {
      data: patch,
      headers: this.authHeaders(token),
      timeout: env.timeoutMs
    });
  }

  deleteBooking(bookingId: number, token: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
      timeout: env.timeoutMs
    });
  }

  private authHeaders(token: string): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Cookie: `token=${token}`
    };
  }
}
