# Detailed Response Parsing Guide

## Parsing Pipeline

The safest pipeline is:

```text
APIResponse
  -> status and headers
  -> raw text
  -> representation check
  -> JSON syntax parsing
  -> unknown value
  -> schema validation
  -> typed data
  -> business assertions
```

Each stage catches a different defect. Combining all stages into `response.json() as Booking` can hide the difference between invalid JSON, an incorrect schema and a wrong business value.

## Step One Inspect Status and Headers

```typescript
expect(response.status()).toBe(200);

const contentType = response.headers()['content-type'] ?? '';
expect(contentType).toContain('application/json');
```

Status and headers are metadata. Reading them does not consume the body.

## Step Two Read Raw Text Once

```typescript
const rawText = await response.text();
```

Raw text is useful for diagnostics and supports both JSON and non-JSON responses. Avoid calling `text()` in one helper and `json()` in another. Keep one owner for body parsing.

## Step Three Check Representation

The parser checks `Content-Type` before JSON conversion. This catches a proxy login page, maintenance page or server error rendered as HTML.

```typescript
if (!contentType.toLowerCase().includes('application/json')) {
  throw new Error(`Expected JSON but received ${contentType}`);
}
```

Real services sometimes omit or mislabel this header. If the documented contract permits that behavior, encode the exception deliberately rather than ignoring content type for every endpoint.

## Step Four Parse JSON Syntax

```typescript
let value: unknown;

try {
  value = JSON.parse(rawText) as unknown;
} catch (error) {
  throw new Error(`Response contained invalid JSON: ${String(error)}`);
}
```

JSON parsing verifies syntax only. It does not prove that fields exist or have correct types.

## Step Five Validate Schema

```typescript
const result = bookingSchema.safeParse(value);

if (!result.success) {
  throw new Error(result.error.message);
}

const booking = result.data;
```

`safeParse` returns a success or failure result instead of throwing immediately. This allows the helper to add endpoint context and a shortened body preview.

## Step Six Check Business Values

```typescript
expect(booking.firstname).toBe(expected.firstname);
expect(booking.totalprice).toBe(expected.totalprice);
```

Schema validation confirms that `firstname` is a string. A business assertion confirms that it is the correct string for this test.

## Nested Data

Booking dates are nested:

```json
{
  "bookingdates": {
    "checkin": "2027-01-10",
    "checkout": "2027-01-15"
  }
}
```

The schema mirrors this nesting. If `bookingdates` is missing or becomes a string, validation fails before the test accesses `checkin`.

## Optional Nullable and Missing Fields

These concepts differ:

- Optional means the property may be absent.
- Nullable means the property may be present with `null`.
- Nullish permits either missing or null.

Zod examples:

```typescript
z.string().optional();
z.string().nullable();
z.string().nullish();
```

`additionalneeds` is optional in this project because a booking response may omit it.

## Arrays

`GET /booking` returns an array of objects:

```json
[
  { "bookingid": 1 },
  { "bookingid": 2 }
]
```

The schema validates both the array and each item:

```typescript
const bookingIdListSchema = z.array(
  z.object({ bookingid: z.number().int().positive() })
);
```

An empty array is valid. Do not require at least one record in a shared practice environment unless the test creates the matching record first.

## Plain Text and Empty Bodies

Use a text parser when the contract is plain text:

```typescript
const body = (await response.text()).trim();
expect(body).toBe('Created');
```

Do not attempt JSON parsing for a delete response without a JSON contract. Assert status and confirm server state through a later GET.

## Error Message Design

Useful parsing errors include:

- method and URL or a clear operation name;
- status code;
- actual content type;
- whether the body was empty or invalid JSON;
- schema validation details;
- a shortened and sanitized body preview.

Never include passwords, tokens, cookies or sensitive personal information in an error preview.

## Generic Parser Type Parameter

```typescript
async function parseJsonResponse<T>(
  response: APIResponse,
  schema: ZodType<T>
): Promise<T>
```

`T` represents the validated output type. The supplied schema determines the actual runtime check. The function returns `T` only after validation succeeds.

## Unit Testing the Parser

The project separates `parseJsonText` from network handling so these cases can be tested quickly:

- valid JSON with a matching schema;
- malformed JSON;
- valid JSON with incorrect types;
- an empty body.

These tests run without calling the external API and give immediate feedback when parsing logic changes.

## Parsing Checklist

Before using response fields, confirm:

1. Did the status match the scenario?
2. Did the content type match the representation?
3. Was the body read only once?
4. Was JSON parsed as `unknown`?
5. Was the value validated at runtime?
6. Were important business values asserted separately?
7. Were sensitive values excluded from diagnostics?

