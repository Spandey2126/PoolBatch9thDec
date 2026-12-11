# Restful Booker API Test Cases

| ID | Type | Method and Endpoint | Scenario | Expected Result | Automated |
|---|---|---|---|---|---|
| RB 001 | Smoke | GET `/ping` | Check API health | HTTP 201 and plain text `Created` | Yes |
| RB 002 | Positive | POST `/auth` | Authenticate with documented demo credentials | HTTP 200 and nonempty token | Yes |
| RB 003 | Negative | POST `/auth` | Authenticate with invalid credentials | HTTP 200 and `Bad credentials` reason | Yes |
| RB 004 | Positive | GET `/booking` | List booking identifiers | HTTP 200 and JSON array matching schema | Yes |
| RB 005 | Negative | GET `/booking/{id}` | Read a missing booking | HTTP 404 and `Not Found` | Yes |
| RB 006 | CRUD | POST `/booking` | Create a unique booking | HTTP 200, positive ID and matching booking data | Yes |
| RB 007 | CRUD | GET `/booking/{id}` | Read the created booking | HTTP 200 and matching data | Yes |
| RB 008 | CRUD | PATCH `/booking/{id}` | Update price and additional needs | HTTP 200 and updated fields | Yes |
| RB 009 | CRUD | DELETE `/booking/{id}` | Delete using token cookie | HTTP 201 | Yes |
| RB 010 | State | GET `/booking/{id}` | Read after deletion | HTTP 404 | Yes |
| RB 011 | Unit | Local parser | Parse valid JSON | Typed value returned | Yes |
| RB 012 | Unit | Local parser | Parse malformed JSON | Clear syntax error | Yes |
| RB 013 | Unit | Local parser | Validate wrong field type | Clear schema error | Yes |
| RB 014 | Unit | Local parser | Parse empty body | Clear empty-body error | Yes |

## Suggested Extensions

| ID | Type | Scenario | Expected Result |
|---|---|---|---|
| RB 015 | Positive | Filter IDs by first and last name | Only matching IDs are returned |
| RB 016 | CRUD | Replace a complete booking with PUT | Entire response matches replacement data |
| RB 017 | Security | PATCH without a token | Request is rejected |
| RB 018 | Validation | Create with missing required fields | Controlled client or server error |
| RB 019 | Contract | Validate date string format | Dates match the agreed format |
| RB 020 | Headers | Send unsupported content type | Controlled error response |
