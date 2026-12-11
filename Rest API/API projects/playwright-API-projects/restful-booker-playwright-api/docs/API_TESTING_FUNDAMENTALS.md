# API Testing Fundamentals

## Testing Goals

API testing checks whether a service accepts valid requests, rejects invalid requests, protects restricted operations, preserves its contract and changes server state correctly.

## Beginner Test Design Checklist

For each endpoint, identify:

1. HTTP method and path.
2. Required and optional headers.
3. Path and query parameters.
4. Request body fields and data types.
5. Authentication requirements.
6. Expected success status and body.
7. Expected error behavior.
8. Data created or changed by the request.
9. Cleanup needed after the test.

## Test Categories

### Functional Tests

Verify that the endpoint performs its intended operation. Example: creating a booking returns an ID and the submitted booking details.

### Negative Tests

Verify controlled behavior for invalid inputs. Examples include invalid credentials, a missing booking ID, missing fields and incorrect data types.

### Contract Tests

Verify the response schema, including required properties, data types, nested objects and nullable or optional fields.

### Security Focused Tests

Verify authentication and authorization boundaries. A learner project should check missing or invalid tokens without attempting harmful exploitation.

### Reliability Tests

Verify deterministic behavior, cleanup and independence from shared data. Public practice environments are not suitable for load or availability testing.

## Test Case Pattern

Use Arrange, Act and Assert:

- Arrange creates test data and authentication.
- Act sends one meaningful API request.
- Assert checks transport, contract and business results.

For workflows, repeat the Act and Assert pair at each state transition so a failure identifies the exact operation.

## Strong Versus Weak Assertions

Weak assertion:

```typescript
expect(response.ok()).toBeTruthy();
```

Stronger assertions:

```typescript
expect(response.status()).toBe(200);
expect(response.headers()['content-type']).toContain('application/json');

const body = await parseJsonResponse(response, bookingSchema);
expect(body.firstname).toBe(expectedFirstname);
expect(body.totalprice).toBe(expectedPrice);
```

The stronger version explains what the contract promises and detects more defects.

## Data Independence

Tests should not rely on a fixed booking ID because another user or reset may remove it. Create data when a test needs a known record. Use a unique name suffix and remove created data when possible.

## Intermediate Topics

### Idempotency

Repeatable methods such as GET and PUT should produce the same final state when called with the same data. POST usually creates a new resource for every call.

### Eventual Consistency

Some systems update asynchronously. A test may need bounded polling instead of an immediate assertion. Restful Booker is mostly synchronous, so polling is not included by default.

### Contract Drift

Contract drift occurs when a response adds, removes or changes fields. Decide whether schemas should reject unknown fields. Zod object schemas strip unknown keys by default; use `.strict()` when unexpected fields must fail the test.

### Test Retries

Retries can reduce noise from network instability but can also hide product defects. CI retries are limited, and local runs do not retry by default.

### Correlation and Logging

Production frameworks should log request identifiers, endpoint, method, status and duration. Sanitize passwords, tokens, cookies and personal data before attaching requests or responses to reports.

## Review Questions

1. What is the difference between a path parameter and query parameter?
2. Why is HTTP 200 insufficient as the only assertion?
3. When should a response be parsed as text instead of JSON?
4. What does runtime schema validation provide that TypeScript alone cannot?
5. Why should write tests create and clean up their own data?
6. What is the difference between PUT and PATCH?
7. Why can unrestricted retries be dangerous?

