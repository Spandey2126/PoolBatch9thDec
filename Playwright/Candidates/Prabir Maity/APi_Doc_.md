# 📘 PROJECT SUBMISSION DOCUMENT

## Book Store API Automation Framework
### API Testing with Playwright + TypeScript

| | |
|---|---|
| **Project Name** | BookStoreAPI_V2 – REST API Automation Framework |
| **Author** | Prabir Maity |
| **Submission Date** | 09 November 2026 |
| **Framework** | Playwright Test |
| **Language** | TypeScript |
| **Runtime** | Node.js v20+ |
| **Application Under Test (AUT)** | https://bookstore.toolsqa.com (Book Store Web API v1) |
| **Total Test Cases** | 18 |
| **Execution Result** | ✅ 18 Passed / 0 Failed (16.1s, 1 worker) |

---

## 1. Project Objective
To design and develop a **robust, self-healing API automation framework** using Playwright and TypeScript that validates the complete user journey of the ToolsQA Book Store Web API — including **user registration, authentication (JWT), authorization, book search, and shopping-cart (book collection) management** — covering both **positive and negative** scenarios.

---

## 2. Scope & API Endpoints Covered

| # | Module | Endpoint | Method | Purpose |
|---|--------|----------|--------|---------|
| 1 | Account | `/Account/v1/User` | POST | Create new user |
| 2 | Account | `/Account/v1/GenerateToken` | POST | Login / generate JWT token |
| 3 | Account | `/Account/v1/Authorized` | POST | Verify authorized access |
| 4 | Account | `/Account/v1/User/{UUID}` | GET | Get user account details |
| 5 | BookStore | `/BookStore/v1/Books` | GET | Get all books |
| 6 | BookStore | `/BookStore/v1/Book?ISBN=` | GET | Get single book by ISBN |
| 7 | BookStore | `/BookStore/v1/Books` | POST | Add book(s) to user cart |

---

## 3. Framework Architecture / Project Structure

```text
BookStoreAPi_V2/
├── tests/
│   ├── Account/
│   │   ├── UserAuth/
│   │   │   ├── Test.UserAuth.spec.ts          → Setup: user creation + login flow
│   │   │   └── Test.UserAuth.Negative.spec.ts → Negative auth tests
│   │   ├── UserTestData/
│   │   │   └── UserDetails.json               → Shared test-state store
│   │   └── Test_Account.spec.ts               → User details positive/negative
│   └── BooksStore/
│       └── Test_BookStore.spec.ts             → Books & cart flows
├── playwright.config.ts                       → Projects, ordering, and worker config
├── package.json
└── PROJECT_SUBMISSION.md
```

---

## 4. Test Strategy & Design Highlights

1. **Project Dependencies (Execution Order):** The `setup` project (user creation + token) always runs first. Subsequent projects (`negative`, `account`, and `bookstore`) declare `dependencies: ['setup']`, guaranteeing valid test data.
2. **Single Worker + Serial Mode:** Configured `workers: 1` and `test.describe.serial()` to prevent race conditions on the shared `UserDetails.json` state file.
3. **State Management via JSON Store:** Dynamic variables like `userID`, `userName`, `token`, and `expires` are persisted in `UserDetails.json` and shared across multiple spec files.
4. **Self-Healing Authentication:** Every protected flow generates a **fresh JWT token at runtime** before executing the test, eliminating flaky 401 failures caused by expired tokens.
5. **Dynamic Test Data Selection:** 
   - Unique usernames generated via `"TestUser" + Date.now()`.
   - Cart tests **inspect the current cart first** and automatically pick an ISBN from a pool that is not already present, preventing duplicate-add false failures.
6. **Comprehensive Assertions:** Validated HTTP status codes, application error codes (1200, 1205, 1207, 1210), error messages, response times (< 2s), and response-body data payloads.
7. **Version-Tolerant Assertions:** Duplicate-book error code checks accept both legacy (`1204`) and current (`1210`) codes, keeping the suite green across server updates.
8. **Resilience Settings:** Implemented a 60s test timeout + 1 automatic retry to absorb free-tier server latency.

---

## 5. Test Case Inventory (18 Tests)

| ID | Spec File | Test Case | Type | Key Assertion |
|----|-----------|-----------|------|---------------|
| TC01 | Test.UserAuth | User account creation with valid credentials | Positive | 201, userID returned |
| TC02 | Test.UserAuth | Generate access token with valid credentials | Positive | 200, token + "Success" |
| TC03 | Test.UserAuth | Authorized access with valid credentials | Positive | 200, body = true |
| TC04 | Test.UserAuth.Negative | User creation with empty username/password | Negative | 400, code 1200 |
| TC05 | Test.UserAuth.Negative | User creation with invalid password | Negative | 400, code 1300 |
| TC06 | Test.UserAuth.Negative | Authorized access for unregistered user | Negative | 404, code 1207 |
| TC07 | Test_Account | Get user details without authorization token | Negative | 401, code 1200 |
| TC08 | Test_Account | Get user details with valid userId | Positive | 200, data matches |
| TC09 | Test_BookStore | Get all books – status check | Positive | 200 |
| TC10 | Test_BookStore | Get all books – response time check | Perf. | < 2000 ms |
| TC11 | Test_BookStore | Invalid ISBN – status check | Negative | 400 |
| TC12 | Test_BookStore | Invalid ISBN – error code check | Negative | code 1205 |
| TC13 | Test_BookStore | Invalid ISBN – error message check | Negative | exact message match |
| TC14 | Test_BookStore | Valid ISBN – status check | Positive | 200 |
| TC15 | Test_BookStore | Valid ISBN – book details payload | Positive | isbn/title/author match |
| TC16 | Test_BookStore | Add to cart without authorized access | Negative | 401, code 1200 |
| TC17 | Test_BookStore | Add to cart with authorized access & fresh ISBN | Positive | 201, book in cart |
| TC18 | Test_BookStore | Add to cart with duplicate ISBN | Negative | 400, code 1204/1210 |

---

## 6. Execution Results

```text
Running 18 tests using 1 worker
✅ [setup]      User account creation with valid username and password
✅ [setup]      Generate access token with valid credentials
✅ [setup]      Authorized access with valid credentials
✅ [negative]   User account creation with empty username or password
✅ [negative]   User account creation with invalid password
✅ [negative]   Authorized access for unregistered user
✅ [account]    Get user account details without authorization token
✅ [account]    Get user account details with valid userId
✅ [bookstore]  All Books / Single Book / Add to Cart tests (10 tests)

  18 passed (16.1s)
```
*HTML report successfully generated via `reporter: 'html'` configuration.*

---

## 7. Challenges Faced & Solutions (Engineering Log)

| # | Challenge | Root Cause | Solution Applied |
|---|-----------|-----------|------------------|
| 1 | Environment setup failure (`ERR_MODULE_NOT_FOUND`) | Node.js 18 < required Node 20 | Upgraded to Node 20+ via NVM |
| 2 | Invalid-ISBN test expected 404, API returned 400 | API treats bad data as Bad Request | Aligned assertion to real API contract (400 + 1205) |
| 3 | Random 401 "User not authorized" failures | Expired JWT + parallel file writes | Fresh token generation per flow; `workers: 1` + project dependencies |
| 4 | `GenerateToken` 30s timeouts | Username grew unbounded (timestamp appended every run) | Fixed base name `"TestUser" + Date.now()`; 60s timeout + retry |
| 5 | Duplicate-book 400 on "fresh" add | Stale cart state from previous runs | Cart inspection + automatic free-ISBN selection from pool |
| 6 | Duplicate error code changed 1204 → 1210 | Server-side API version update | Version-tolerant assertion `['1204','1210']` |

---

## 8. How to Run This Project

```bash
# 1. Prerequisites: Node.js >= 20
node -v

# 2. Install dependencies
npm install
npx playwright install

# 3. Run the full suite (order is handled automatically by project dependencies)
npx playwright test

# 4. View the HTML report
npx playwright show-report
```

---

## 9. Future Enhancements
- Schema validation of responses using Zod or Joi.
- Environment-based configurations (Dev / QA / Prod).
- CI/CD pipeline integration (GitHub Actions) with automated report artifacts.
- Data-driven testing using multiple JSON/CSV payloads.
- Coverage expansion for remaining endpoints: `PUT /Books/{ISBN}` (replace book) and `DELETE /Books/{UUID}` (clear cart).

---

## 10. Conclusion
This project demonstrates a **production-minded API testing approach**: deterministic execution order, self-healing authentication, dynamic test data management, and version-tolerant assertions. The final suite achieves a **100% pass rate (18/18)** with stable, repeatable runs — successfully validating the complete Book Store API user journey from registration to cart management.

---
*Submitted by: Prabir Maity   
*Framework: Playwright + TypeScript | Date: 09-Nov-2026*