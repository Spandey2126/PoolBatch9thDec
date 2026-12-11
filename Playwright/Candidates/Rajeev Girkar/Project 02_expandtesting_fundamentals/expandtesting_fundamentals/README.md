# Expand Testing Fundamentals

Playwright end-to-end practice tests for [Expand Testing](https://practice.expandtesting.com/). The suite exercises common browser automation scenarios against the site's public practice pages.

## Prerequisites

- Node.js (the project uses Playwright Test `^1.64.1`; use a current Node.js LTS release)
- npm
- Network access to `practice.expandtesting.com`

## Setup

From the project root, install the locked npm dependencies and the Playwright browser binaries:

```sh
npm ci
npx playwright install
```

To install only the browsers configured for this project:

```sh
npx playwright install chromium firefox webkit
```

On Linux CI machines, install required operating-system dependencies as well:

```sh
npx playwright install --with-deps
```

## Test commands

Run the complete test suite:

```sh
npx playwright test
```

Run a specific test file:

```sh
npx playwright test tests/smoke_test_cases/authentication.spec.ts
```

Run tests in one configured browser:

```sh
npx playwright test --project=chromium
```

Useful interactive and diagnostic commands:

```sh
npx playwright test --ui
npx playwright test --headed
npx playwright show-report
```

The HTML report is generated in `playwright-report/`. Playwright traces are collected on the first retry. On CI, tests retry twice and use one worker; locally, retries are disabled and worker count uses Playwright's default.

## Scope

The tests are under `tests/smoke_test_cases/`. They cover:

- Alerts, dialogs, menus, browser events, and permissions
- Assertions, locators, navigation, and page content
- Authentication, forms, validation, contact, and feedback
- Autocomplete, widgets, selection controls, and dynamic elements
- DOM challenges, drag and drop, iframes, and windows
- File handling, images, scrolling, tables, and sorting
- Status codes, diagnostics, and scenarios involving random or flaky behavior

The suite targets the public Expand Testing practice pages; it does not start or test a locally hosted application.

## Page objects

Reusable page objects live in the project-root `pages/` directory, alongside `tests/`. Each object owns the selectors and common interactions for a practice page, while specs retain assertions and scenario intent. Shared URL construction is handled by `BasePage`; add page-specific classes in the relevant file under `pages/` and extend `BasePage`. Specs import these page objects using paths relative to their location under `tests/smoke_test_cases/`.

Test fixtures live in the project-root `test-data/` directory. Reference fixture files from the project root (for example, `test-data/sample.txt`).

## Browser support

Playwright is configured to run projects for:

- Chromium
- Firefox 
- WebKit

Install the corresponding Playwright browser before running tests. 
