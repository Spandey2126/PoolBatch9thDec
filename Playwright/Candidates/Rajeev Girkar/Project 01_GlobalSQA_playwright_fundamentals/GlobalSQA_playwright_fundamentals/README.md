# GlobalSQA Playwright Fundamentals

Playwright UI tests for the interactive widgets and sample form on the public GlobalSQA demo site.

## Prerequisites

- Node.js (LTS recommended) and npm
- Network access to the public demo pages listed below
- A supported operating system for Playwright's Chromium browser

## Installation

From this directory:

```sh
npm ci
npx playwright install chromium
```

On Linux CI machines, install browser system dependencies as well:

```sh
npx playwright install --with-deps chromium
```

## Commands

Run the complete test suite:

```sh
npx playwright test
```

Run a specific test file or matching test:

```sh
npx playwright test tests/widget/accordion.spec.ts
npx playwright test --grep "accordion"
```

Run with a visible browser, or open the HTML report after a run:

```sh
npx playwright test --headed
npx playwright show-report
```

The HTML reporter is configured in `playwright.config.ts`. Test output is written to `test-results/` and the report to `playwright-report/`.

## Page objects

Widget specs use page objects in `pages/` for navigation, selectors, and UI interactions; assertions remain in the specs.

## Target URLs

Tests navigate to these live pages:

- Accordion and tabs: <https://www.globalsqa.com/demo-site/accordion-and-tabs/>
- Alerts: <https://www.globalsqa.com/demo-site/alertbox/>
- Auto-complete: <https://www.globalsqa.com/demo-site/auto-complete/>
- Date picker: <https://www.globalsqa.com/demo-site/datepicker/>
- Dialog boxes: <https://www.globalsqa.com/demo-site/dialog-boxes/>
- Drag and drop: <https://www.globalsqa.com/demo-site/draganddrop/>
- Draggable: <https://www.globalsqa.com/demo-site/draggable/>
- Frames and windows: <https://www.globalsqa.com/demo-site/frames-and-windows/>
- Dropdown menu: <https://www.globalsqa.com/demo-site/select-dropdown-menu/>
- Select elements: <https://www.globalsqa.com/demo-site/select-elements/>
- Sliders: <https://www.globalsqa.com/demo-site/sliders/>
- Spinner: <https://www.globalsqa.com/demo-site/spinner/>
- Toolbar: <https://www.globalsqa.com/demo-site/toolbar/>
- Tooltips: <https://www.globalsqa.com/demo-site/tooltip/>
- Sample form: <https://www.globalsqa.com/samplepagetest/>

The sample-form tests also enter `https://www.google.com` as a value in the form's Website field; they do not navigate to Google.

