import { z } from 'zod';
import { test, expect } from '../src/fixtures/api.fixture';
import { parseJsonText } from '../src/utils/response-parser';

const exampleSchema = z.object({
  id: z.number(),
  name: z.string()
});

test.describe('Response parser unit tests', () => {
  test('@unit returns typed data for valid JSON and schema', () => {
    const result = parseJsonText('{"id":7,"name":"Booking"}', exampleSchema, 'Example');
    expect(result.name).toBe('Booking');
  });

  test('@unit explains malformed JSON', () => {
    expect(() => parseJsonText('{"id":', exampleSchema, 'Malformed example')).toThrow(
      /contained invalid JSON/i
    );
  });

  test('@unit explains a schema mismatch', () => {
    expect(() => parseJsonText('{"id":"7","name":"Booking"}', exampleSchema, 'Schema example')).toThrow(
      /did not match the expected schema/i
    );
  });

  test('@unit explains an empty response body', () => {
    expect(() => parseJsonText('  ', exampleSchema, 'Empty example')).toThrow(/body was empty/i);
  });
});
