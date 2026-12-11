import type { APIResponse } from '@playwright/test';
import type { ZodType } from 'zod';

const shorten = (value: string, limit = 300): string =>
  value.length <= limit ? value : `${value.slice(0, limit)}...`;

/**
 * Parses JSON text and validates its structure. Keeping this function separate
 * makes parsing behavior easy to unit test without sending a network request.
 */
export function parseJsonText<T>(
  rawText: string,
  schema: ZodType<T>,
  context = 'API response'
): T {
  const trimmed = rawText.trim();

  if (!trimmed) {
    throw new Error(`${context} body was empty; expected JSON.`);
  }

  let unknownValue: unknown;
  try {
    unknownValue = JSON.parse(trimmed) as unknown;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `${context} contained invalid JSON. ${message}. Body: ${shorten(trimmed)}`
    );
  }

  const result = schema.safeParse(unknownValue);
  if (!result.success) {
    throw new Error(
      `${context} did not match the expected schema. ${result.error.message}. ` +
      `Body: ${shorten(trimmed)}`
    );
  }

  return result.data;
}

/**
 * Reads a Playwright APIResponse exactly once, verifies that the server says it
 * returned JSON, converts the text into an unknown JavaScript value, and then
 * validates that value with the supplied Zod schema.
 */
export async function parseJsonResponse<T>(
  response: APIResponse,
  schema: ZodType<T>,
  context = `${response.request().method()} ${response.url()}`
): Promise<T> {
  const contentType = response.headers()['content-type'] ?? '';
  const rawText = await response.text();

  if (!contentType.toLowerCase().includes('application/json')) {
    throw new Error(
      `${context} returned content-type "${contentType || 'missing'}"; expected JSON. ` +
      `Status: ${response.status()}. Body: ${shorten(rawText)}`
    );
  }

  return parseJsonText(rawText, schema, context);
}

export async function parseTextResponse(response: APIResponse): Promise<string> {
  return (await response.text()).trim();
}
