# Restful Booker API Testing with Playwright and TypeScript

This project is a practical API automation framework for the [Restful Booker API](https://restful-booker.herokuapp.com/apidoc/index.html). It is designed for QA engineers learning API testing from beginner to intermediate level.

The framework demonstrates health checks, authentication, booking queries, complete CRUD testing, negative scenarios, reusable API clients, custom fixtures, test-data factories, runtime schema validation, response parsing, HTML and JSON reports, and GitHub Actions.

## What You Will Learn

After working through the project, you should be able to:

- explain requests, responses, HTTP methods, status codes, headers, query parameters and bodies;
- send API requests with Playwright without opening a browser;
- separate request code from test assertions;
- parse plain-text and JSON responses safely;
- validate a JSON response with a Zod schema;
- obtain and use an authentication token;
- automate create, read, update, partial update and delete operations;
- design positive, negative, contract and end-to-end API tests;
- read Playwright HTML and JSON reports;
- execute the tests in GitHub Actions.

## API Under Test

Base URL:

```text
https://restful-booker.herokuapp.com
```

API documentation:

```text
https://restful-booker.herokuapp.com/apidoc/index.html
```

Restful Booker is a public practice API. Its data is shared and may reset. Keep tests independent, create their own data, and avoid performance or destructive bulk testing.

## Prerequisites

- Node.js 20 or 22 LTS
- npm 10 or later
- Visual Studio Code or another editor
- Network access to the Restful Booker host

These are API-only Playwright tests, so browser installation is not required.

Check your installation:

```bash
node --version
npm --version
```

## Quick Start

### Windows PowerShell

```powershell
npm install
Copy-Item .env.example .env
npm run typecheck
npm test
```

### macOS and Linux

```bash
npm install
cp .env.example .env
npm run typecheck
npm test
```

Open the last HTML report:

```bash
npm run report
```

## Available Commands

| Command | Purpose |
|---|---|
| `npm test` | Run all tests |
| `npm run test:smoke` | Run health, authentication and read smoke tests |
| `npm run test:crud` | Run the booking lifecycle test |
| `npm run test:negative` | Run negative scenarios |
| `npm run test:unit` | Run response parser unit tests |
| `npm run typecheck` | Check TypeScript types without producing output files |
| `npm run report` | Open the latest Playwright HTML report |
| `npm run test:debug` | Run with the Playwright inspector and one worker |

## Project Structure

```text
restful-booker-playwright-api/
├── .github/workflows/api-tests.yml
├── docs/
│   ├── API_TESTING_FUNDAMENTALS.md
│   ├── RESPONSE_PARSING_GUIDE.md
│   └── TEST_CASES.md
├── src/
│   ├── api/restful-booker.client.ts
│   ├── config/env.ts
│   ├── data/booking.factory.ts
│   ├── fixtures/api.fixture.ts
│   ├── models/booking.model.ts
│   └── utils/response-parser.ts
├── tests/
│   ├── auth.spec.ts
│   ├── booking-lifecycle.spec.ts
│   ├── booking-read.spec.ts
│   ├── health.spec.ts
│   └── response-parser.spec.ts
├── .env.example
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## API Testing Fundamentals

### What Is an API

An Application Programming Interface allows two software systems to exchange data using an agreed contract. A test sends a request to an endpoint and evaluates the response.

```text
Test client  ->  HTTP request  ->  API server
Test client  <-  HTTP response <-  API server
```

For example, `GET /booking/10` asks the server for booking 10. The response contains an HTTP status, headers and a body.

### Important Parts of a Request

| Part | Example | Purpose |
|---|---|---|
| Method | `POST` | Tells the server which operation is requested |
| Base URL | `https://restful-booker.herokuapp.com` | Identifies the server |
| Path | `/booking` | Identifies the resource |
| Query parameter | `?firstname=John` | Filters or modifies a request |
| Header | `Content-Type: application/json` | Adds request metadata |
| Cookie | `token=abc123` | Carries authentication information |
| Body | `{ "firstname": "John" }` | Sends data to create or update a resource |

### HTTP Methods

| Method | Typical Meaning | Restful Booker Example | Idempotent |
|---|---|---|---|
| GET | Read data | `GET /booking/1` | Yes |
| POST | Create data or execute an action | `POST /booking` and `POST /auth` | Usually no |
| PUT | Replace a complete resource | `PUT /booking/1` | Yes |
| PATCH | Update selected fields | `PATCH /booking/1` | Depends on implementation |
| DELETE | Remove a resource | `DELETE /booking/1` | Usually yes |

Idempotent means that repeating the same request should leave the server in the same final state. A repeated POST can create multiple records, so POST is normally not idempotent.

### Response Components

An API response has three important parts:

1. Status code, such as `200`, `201`, `403` or `404`.
2. Headers, such as `content-type: application/json`.
3. Body, which may contain JSON, text, HTML or no content.

Never assume that HTTP 200 alone proves the response is correct. Validate the status, headers, body structure and business values that matter to the scenario.

### Common Status Code Groups

| Range | Meaning | Examples |
|---|---|---|
| 2xx | Request accepted or completed | 200 OK and 201 Created |
| 3xx | Redirection | 301 Moved Permanently |
| 4xx | Client-side request problem | 400 Bad Request and 404 Not Found |
| 5xx | Server-side failure | 500 Internal Server Error |

This practice API sometimes uses status codes differently from modern REST conventions. Tests should first document the actual contract, then assert it consistently.

### Headers and Content Types

`Content-Type` describes the response body format. Common values include:

- `application/json` for JSON;
- `text/plain` for plain text;
- `text/html` for HTML;
- `application/xml` for XML.

The `/ping` endpoint returns plain text, while booking and authentication endpoints return JSON. The project deliberately parses these responses differently.

### Path and Query Parameters

A path parameter identifies a specific resource:

```text
GET /booking/123
```

Here, `123` is the booking ID.

A query parameter filters or modifies a request:

```text
GET /booking?firstname=John&lastname=Smith
```

Playwright encodes query parameters when they are passed through the `params` option.

### Authentication and Authorization

Authentication proves who the caller is. Authorization determines what the caller may do.

Restful Booker accepts documented demo credentials at `POST /auth` and returns a token. Update and delete calls then send that token in a cookie:

```text
Cookie: token=generated_token_value
```

The custom `authToken` fixture performs this setup and gives each test a usable token.

### Positive Negative and Contract Tests

- Positive tests use valid inputs and confirm expected success behavior.
- Negative tests use invalid, missing or unauthorized inputs and confirm controlled failure behavior.
- Contract tests verify that fields, types and nested structures match the agreed schema.
- Workflow tests connect several calls, such as create, read, update and delete.

A strong API suite uses all four types. A positive status assertion alone provides limited coverage.

## Framework Design

### API Client Layer

`RestfulBookerClient` contains endpoint paths and request construction. Test files do not repeat URLs, headers or token syntax.

```typescript
const response = await api.createBooking(requestBody);
```

If an endpoint path or common header changes, update the client once.

### Model and Schema Layer

TypeScript types help during development, but they disappear when the code runs. A server can still return incorrect data. Zod schemas validate real runtime values.

```typescript
export const bookingSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: z.object({
    checkin: z.string(),
    checkout: z.string()
  }),
  additionalneeds: z.string().optional()
});
```

The inferred TypeScript type and runtime schema stay together:

```typescript
export type Booking = z.infer<typeof bookingSchema>;
```

### Fixture Layer

The fixture creates a reusable API client and token. This removes repeated setup from tests.

```typescript
test('@crud example', async ({ api, authToken }) => {
  // api and authToken are ready to use
});
```

### Test Data Factory

`buildBooking()` creates valid default data and accepts overrides. A timestamp suffix reduces collisions in the shared public environment.

```typescript
const booking = buildBooking({
  totalprice: 500,
  additionalneeds: 'Late checkout'
});
```

## Detailed Response Parsing

Response parsing converts the raw bytes returned by the server into data that the test can examine. Parsing and validation are related, but they are not the same operation.

### Five Parsing Stages

1. Read the status and headers without consuming the body.
2. Read the body once as text.
3. Confirm that `Content-Type` matches the expected representation.
4. Convert JSON text into an `unknown` JavaScript value.
5. Validate the unknown value with a runtime schema before treating it as trusted data.

The project follows these stages in `src/utils/response-parser.ts`.

### Why Read the Body as Text First

Playwright provides `response.json()`, but reading text first produces better diagnostics. If the server unexpectedly returns HTML, an empty body or malformed JSON, the helper can include a safe body preview in the error.

```typescript
const rawText = await response.text();
```

An HTTP response body is a stream-like resource. Avoid reading it repeatedly in different helpers. Read it once, then parse and validate that value.

### Content Type Validation

Before running `JSON.parse`, the helper checks the response header:

```typescript
const contentType = response.headers()['content-type'] ?? '';

if (!contentType.toLowerCase().includes('application/json')) {
  throw new Error('Expected JSON but received another representation');
}
```

This distinguishes a representation problem from a JSON syntax problem. For example, an HTML error page beginning with `<!DOCTYPE html>` should not be reported merely as a mysterious JSON failure.

### JSON Syntax Parsing

`JSON.parse` converts text into an untrusted JavaScript value:

```typescript
const unknownValue: unknown = JSON.parse(rawText);
```

Use `unknown`, not `any`. `unknown` forces the program to validate or narrow the value before accessing fields. `any` disables type safety and can hide defects.

The following is valid JSON:

```json
{
  "bookingid": 123,
  "booking": {
    "firstname": "John"
  }
}
```

The following is not valid JSON because the property name is not quoted:

```text
{ bookingid: 123 }
```

### Schema Validation

Valid JSON can still have the wrong contract. These values are syntactically valid but may be incorrect:

```json
{
  "bookingid": "123",
  "booking": null
}
```

Zod checks required fields, types and nesting:

```typescript
const result = schema.safeParse(unknownValue);

if (!result.success) {
  throw new Error(`Schema mismatch: ${result.error.message}`);
}

return result.data;
```

After validation, `result.data` has the TypeScript type associated with the schema.

### Complete Parsing Example

```typescript
const response = await api.createBooking(requestBody);

expect(response.status()).toBe(200);

const created = await parseJsonResponse(
  response,
  createBookingResponseSchema,
  'Create booking'
);

expect(created.bookingid).toBeGreaterThan(0);
expect(created.booking.firstname).toBe(requestBody.firstname);
```

This example checks transport behavior, parses the representation, validates the contract, and checks business values.

### Plain Text Responses

Not every response is JSON. `/ping` returns plain text:

```typescript
const response = await api.healthCheck();

expect(response.status()).toBe(201);
expect(response.headers()['content-type']).toContain('text/plain');
expect(await parseTextResponse(response)).toBe('Created');
```

Choose the parser based on the documented and observed response format.

### Empty Response Bodies

Delete operations often return no JSON body. Do not call a JSON parser when the contract does not promise JSON. For deletion, this project verifies the status and then sends a GET to confirm the resource is gone.

### Parsing Errors Versus Assertion Failures

These failures answer different questions:

| Failure | Meaning |
|---|---|
| Content-type error | The server returned the wrong representation |
| JSON syntax error | The body was not valid JSON |
| Schema validation error | JSON was valid but its shape or types were wrong |
| Business assertion error | The structure was valid but a meaningful value was wrong |

Keeping these stages separate makes defect reports much clearer.

More examples are available in [docs/RESPONSE_PARSING_GUIDE.md](docs/RESPONSE_PARSING_GUIDE.md).

## CRUD Workflow Explained

The lifecycle test performs these steps:

1. Authenticate and obtain a token.
2. Create a unique booking with POST.
3. Parse and validate the create response.
4. Read the booking with GET.
5. Partially update fields with PATCH and the token cookie.
6. Delete the booking with DELETE.
7. Confirm a later GET returns 404.

The test is serial because every step depends on the ID created by the previous step. It also cleans up its data instead of leaving a known booking behind.

## Assertions by Layer

| Layer | What to Validate | Examples |
|---|---|---|
| Transport | Protocol-level result | Status, content type and headers |
| Syntax | Representation can be parsed | Valid JSON or expected text |
| Contract | Shape and data types | Required fields and nested objects |
| Business | Meaningful values | Price updated and name matches request |
| State | Server state changed correctly | Deleted booking returns 404 |
| Security | Protected operations reject unauthorized callers | Invalid credentials or missing token |

## Environment Configuration

The default values use the credentials published by the practice API:

```dotenv
BASE_URL=https://restful-booker.herokuapp.com
API_USERNAME=admin
API_PASSWORD=password123
API_TIMEOUT_MS=30000
```

Copy `.env.example` to `.env` before local changes. `.env` is excluded by `.gitignore`.

The configuration also reads `HTTPS_PROXY` or `HTTP_PROXY` when a corporate proxy is required.

## Reports

After a run, Playwright creates:

| Path | Contents |
|---|---|
| `playwright-report/index.html` | Interactive test report |
| `test-results/results.json` | Machine-readable results |
| `test-results/artifacts` | Failure context and attachments |

Open the HTML report with `npm run report`.

## GitHub Actions

The included workflow:

1. checks out the repository;
2. installs Node.js 22;
3. runs `npm ci`;
4. performs TypeScript validation;
5. runs all tests;
6. uploads reports even when tests fail.

The public demo credentials are documented test values, but real projects should store credentials in GitHub Secrets and inject them as environment variables.

## Troubleshooting

| Problem | Likely Cause | Resolution |
|---|---|---|
| `getaddrinfo` or connection error | DNS, proxy or firewall | Verify the URL and configure `HTTPS_PROXY` if required |
| Request timeout | Public practice host is slow | Retry once or increase `API_TIMEOUT_MS` carefully |
| Expected JSON but received HTML | Proxy page, outage or incorrect path | Check status, content type and the body preview |
| Invalid JSON error | Truncated or malformed response | Save the raw response and report a server defect |
| Schema mismatch | API contract changed | Compare the actual body with the Zod schema |
| 403 during update or delete | Token absent or invalid | Check the `Cookie: token=...` header |
| CRUD test fails after create | Shared demo environment changed | Rerun once and inspect each response before changing assertions |
| HTML report will not open | No report exists | Run `npm test` first |

## Recommended Practice Exercises

1. Add a filtered booking ID test using `firstname` and `lastname` query parameters.
2. Add a full PUT update test and compare it with PATCH.
3. Add an unauthorized PATCH test without a token.
4. Strengthen booking date validation with a date-format schema.
5. Attach a sanitized response body to the report when a contract check fails.
6. Move the CRUD steps into separate tests with shared setup and cleanup, then explain the trade-offs.
7. Add a custom retry only for network errors, not assertion failures.

## Safety and Test Independence

- Use only the public practice API and documented demo credentials.
- Do not run load, stress or denial-of-service tests against this host.
- Create unique data for tests that write records.
- Delete created records when the scenario permits.
- Do not rely on booking IDs created by another learner.
- Avoid assertions based on the total number of shared bookings.
- Never print real credentials or tokens in production test logs.

## Additional Learning Material

- [API testing fundamentals](docs/API_TESTING_FUNDAMENTALS.md)
- [Detailed response parsing guide](docs/RESPONSE_PARSING_GUIDE.md)
- [Test case matrix](docs/TEST_CASES.md)

