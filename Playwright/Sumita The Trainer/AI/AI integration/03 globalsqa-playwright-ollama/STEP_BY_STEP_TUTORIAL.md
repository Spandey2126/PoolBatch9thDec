# Step-by-Step Tutorial: Playwright TypeScript with Local Ollama Llama3

## 1. Project objective

This project demonstrates how to combine:

- **Playwright** for browser automation
- **TypeScript** for reliable, strongly typed test code
- **Ollama** for running an LLM locally
- **Llama3** for generating functional and non-functional test-case ideas
- **Text-file output** for saving the generated test cases

Target application:

```text
https://www.globalsqa.com/samplepagetest/
```

The GlobalSQA page contains a sample form with controls such as text fields, checkboxes, radio buttons, dropdowns, comments, file upload, alert interaction, and a submit button. Because it is a public demo page, its controls can change over time.

---

## 2. Important architecture concept

The project has two related but separate workflows.

### Workflow A: Generate test cases with AI

```text
QA prompt
   ↓
Ollama REST API
   ↓
Local Llama3 model
   ↓
generated/test-cases.txt
```

This workflow creates human-readable test cases. It does not execute them in the browser.

### Workflow B: Execute automated tests

```text
Playwright test files
   ↓
Chromium browser
   ↓
GlobalSQA sample page
   ↓
Console result + HTML report
```

This workflow executes the TypeScript tests. It does not require Ollama because the existing automated tests are deterministic.

This separation is recommended for beginners. AI can help with test design, while Playwright remains responsible for repeatable execution and assertions.

---

## 3. Prerequisites

Install the following software before using the project.

### 3.1 Node.js

Install Node.js 18 or newer.

Verify the installation:

```powershell
node --version
npm --version
```

Example:

```text
v22.x.x
10.x.x
```

### 3.2 Visual Studio Code

Visual Studio Code is recommended for editing and running the project.

Useful extensions:

- Playwright Test for VS Code
- ESLint
- Prettier

### 3.3 Ollama

Install Ollama on the local computer.

Verify it:

```powershell
ollama --version
```

### 3.4 Llama3 model

Download the model locally:

```powershell
ollama pull llama3
```

Confirm that the model is available:

```powershell
ollama list
```

Expected output includes a model named similar to:

```text
llama3:latest
```

---

## 4. Extract and open the project

Extract the ZIP file and open the resulting folder.

Example folder:

```text
globalsqa-playwright-ollama
```

Open PowerShell in that folder.

You can also open it in Visual Studio Code:

```powershell
code .
```

The terminal must point to the folder containing `package.json`.

Check the current folder:

```powershell
Get-Location
Get-ChildItem
```

You should see files such as:

```text
package.json
playwright.config.ts
tsconfig.json
README.md
```

---

## 5. Understand the project structure

```text
globalsqa-playwright-ollama/
├── generated/
│   └── test-cases.txt
├── src/
│   ├── ai/
│   │   ├── check-ollama.ts
│   │   ├── generate-test-cases.ts
│   │   ├── ollama-client.ts
│   │   └── static-test-cases.ts
│   └── utils/
│       └── form-helpers.ts
├── tests/
│   ├── functional/
│   │   └── form.spec.ts
│   └── non-functional/
│       └── quality.spec.ts
├── uploads/
│   └── sample-upload.txt
├── .env.example
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── STEP_BY_STEP_TUTORIAL.md
```

### Folder responsibilities

| File or folder | Purpose |
|---|---|
| `tests/functional` | Contains functional browser tests |
| `tests/non-functional` | Contains quality-related checks |
| `src/ai` | Contains Ollama integration and AI generation logic |
| `src/utils` | Contains reusable Playwright page helpers |
| `generated/test-cases.txt` | Stores AI-generated or fallback test cases |
| `uploads/sample-upload.txt` | Sample file used by the upload test |
| `playwright.config.ts` | Global Playwright configuration |
| `.env` | Local environment configuration created by the user |

---

## 6. Install project dependencies

Run:

```powershell
npm install
```

This reads `package.json` and installs:

- `@playwright/test`
- `typescript`
- `tsx`
- `dotenv`
- Node.js type definitions

After installation, a `node_modules` folder and `package-lock.json` file are created.

Install the Chromium browser used by Playwright:

```powershell
npx playwright install chromium
```

To install all Playwright-supported browsers later, use:

```powershell
npx playwright install
```

---

## 7. Create the environment file

The project provides `.env.example`. Copy it to `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Windows Command Prompt:

```cmd
copy .env.example .env
```

macOS or Linux:

```bash
cp .env.example .env
```

The `.env` file contains:

```env
BASE_URL=https://www.globalsqa.com/samplepagetest/
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3
USE_AI_FOR_TEST_DATA=false
PERFORMANCE_THRESHOLD_MS=8000
```

### Meaning of each variable

| Variable | Explanation |
|---|---|
| `BASE_URL` | Website used by Playwright |
| `OLLAMA_BASE_URL` | Local Ollama API address |
| `OLLAMA_MODEL` | Model used to generate test cases |
| `USE_AI_FOR_TEST_DATA` | Reserved for future runtime AI test-data generation |
| `PERFORMANCE_THRESHOLD_MS` | Maximum accepted navigation duration in milliseconds |

Do not commit `.env` to source control when it contains private configuration.

---

## 8. Start and verify Ollama

Ollama normally starts its local service during installation. If required, start it manually:

```powershell
ollama serve
```

Open another terminal in the project folder and run:

```powershell
npm run check:ollama
```

This script calls:

```text
http://127.0.0.1:11434/api/tags
```

Successful result:

```text
Ollama is reachable. Configured model: llama3
```

### What `check-ollama.ts` does

The script:

1. Loads values from `.env`.
2. Creates an `OllamaClient` object.
3. Calls the local `/api/tags` endpoint.
4. Returns success when Ollama responds.
5. Returns an error when the service is unavailable.

---

## 9. Generate functional and non-functional test cases with Llama3

Run:

```powershell
npm run generate:testcases
```

The command executes:

```text
src/ai/generate-test-cases.ts
```

Expected console messages:

```text
Test cases generated successfully with Ollama.
Saved: generated/test-cases.txt
```

Open:

```text
generated/test-cases.txt
```

### Generation process

The generator sends a prompt asking Llama3 to create:

- At least 15 functional test cases
- At least 10 non-functional test cases
- Positive and negative cases
- Boundary cases
- Accessibility checks
- Performance checks
- Responsive checks
- Compatibility checks
- Security-focused input checks
- Console and network checks

The requested structure is:

```text
ID | Type | Scenario | Preconditions | Steps | Test Data | Expected Result
```

### Fallback behavior

When Ollama is unavailable, the generator does not stop the whole project. It writes test cases stored in:

```text
src/ai/static-test-cases.ts
```

This makes the project usable even when the AI service is not running.

---

## 10. Understand the Ollama client

File:

```text
src/ai/ollama-client.ts
```

The class provides two main methods.

### `isAvailable()`

Checks whether the Ollama server can be reached.

```typescript
const response = await fetch(`${this.baseUrl}/api/tags`);
```

It returns:

- `true` when Ollama is available
- `false` when the connection fails

### `generate(prompt)`

Sends the QA prompt to:

```text
POST /api/generate
```

Important request properties:

```typescript
{
  model: 'llama3',
  prompt,
  stream: false,
  options: { temperature: 0.2 }
}
```

`stream: false` returns one complete response instead of response fragments.

A low temperature such as `0.2` encourages more stable and less random output.

The request has a 120-second timeout because local model generation can take longer than a normal HTTP API request.

---

## 11. Understand Playwright configuration

File:

```text
playwright.config.ts
```

### Test location

```typescript
testDir: './tests'
```

Playwright searches for test files under the `tests` directory.

### Test timeout

```typescript
timeout: 30_000
```

Each test has a maximum duration of 30 seconds.

### Assertion timeout

```typescript
expect: { timeout: 7_000 }
```

Playwright assertions wait up to seven seconds for their condition to become true.

### Base URL

```typescript
baseURL: process.env.BASE_URL ||
  'https://www.globalsqa.com/samplepagetest/'
```

Tests can use:

```typescript
page.goto('/')
```

instead of repeating the complete URL.

### Evidence on failure

```typescript
trace: 'on-first-retry'
screenshot: 'only-on-failure'
video: 'retain-on-failure'
```

These settings help investigate failures.

### Browser project

```typescript
{
  name: 'chromium',
  use: { ...devices['Desktop Chrome'] }
}
```

The current project runs on Chromium using a Desktop Chrome profile.

---

## 12. Understand the reusable page helper

File:

```text
src/utils/form-helpers.ts
```

The `SamplePage` class centralizes locators and common actions.

Example:

```typescript
const sample = new SamplePage(page);
await sample.goto();
await sample.nameInput().fill('Asha Sharma');
```

### Why use a helper class

Without a helper, selectors would be repeated in every test. A helper improves:

- Reusability
- Readability
- Maintainability
- Selector management

### Flexible locator strategy

The helper first tries accessible labels:

```typescript
page.getByLabel(/name/i)
```

It also provides fallback selectors based on `name` or `id`:

```typescript
[name="g2599-name"], #g2599-name
```

This is useful because public sample pages may change their HTML.

---

## 13. Run all automated tests

Run:

```powershell
npm test
```

Equivalent command:

```powershell
npx playwright test
```

Playwright runs both suites:

```text
tests/functional/form.spec.ts
tests/non-functional/quality.spec.ts
```

Typical output:

```text
Running 15 tests using multiple workers
...
15 passed
```

The exact number can vary if tests are added or optional tests are skipped.

---

## 14. Run only functional tests

Run:

```powershell
npm run test:functional
```

These tests verify application behavior such as:

- Form visibility
- Valid text entry
- Email validation
- Checkbox selection
- Radio-button behavior
- File upload
- Alert handling
- Special-character input

### Example functional test

```typescript
test('accepts common valid user inputs', async ({ page }) => {
  const sample = new SamplePage(page);

  await sample.nameInput().fill('Asha Sharma');
  await sample.emailInput().fill('asha.sharma@example.com');
  await sample.websiteInput().fill('https://example.com');
  await sample.commentsInput().fill('Playwright functional test input.');

  await expect(sample.nameInput()).toHaveValue('Asha Sharma');
});
```

The test follows Arrange–Act–Assert thinking:

1. **Arrange:** Create the page helper.
2. **Act:** Fill fields.
3. **Assert:** Verify that values were accepted.

---

## 15. Run only non-functional tests

Run:

```powershell
npm run test:nonfunctional
```

These checks cover selected quality attributes:

- Page-load duration
- HTTPS usage
- Page title quality
- Browser console errors
- Mobile viewport usability
- Keyboard focus
- Failed network requests and server errors

### Performance threshold

The test measures navigation duration:

```typescript
const start = Date.now();
await sample.goto();
const duration = Date.now() - start;
expect(duration).toBeLessThan(threshold);
```

Default threshold:

```env
PERFORMANCE_THRESHOLD_MS=8000
```

This is a basic timing check, not a replacement for tools such as Lighthouse, k6, JMeter, or a full load-testing platform.

Public-site performance varies with internet speed, geographic location, server load, and third-party resources. Adjust the threshold only after collecting realistic baseline results.

---

## 16. Run tests in a visible browser

Run:

```powershell
npm run test:headed
```

This opens Chromium so that you can observe browser actions.

For debugging one test file:

```powershell
npx playwright test tests/functional/form.spec.ts --headed
```

For one test by title:

```powershell
npx playwright test -g "accepts common valid user inputs" --headed
```

---

## 17. Use Playwright UI mode

Run:

```powershell
npm run test:ui
```

UI mode allows you to:

- Select a test
- Run one test at a time
- Inspect steps
- Review DOM snapshots
- Debug failures interactively

This is one of the best ways for beginners to understand test execution.

---

## 18. Open the HTML report

After test execution, run:

```powershell
npm run report
```

The report displays:

- Passed tests
- Failed tests
- Skipped tests
- Execution duration
- Error details
- Screenshots, traces, or video when available

Report folder:

```text
playwright-report/
```

---

## 19. Why some tests may be skipped

The target is a public demo page. Some controls may be removed or renamed.

Example:

```typescript
const checkboxes = page.locator('input[type="checkbox"]');
const count = await checkboxes.count();
test.skip(count === 0, 'No expertise checkboxes are present.');
```

A skipped test means its prerequisite control was not present. It does not automatically mean that the test framework failed.

This approach prevents optional-control tests from creating false failures when the demo page changes.

---

## 20. Difference between generated and automated test cases

The generated text file is a test-design artifact. The TypeScript files are executable automation.

| Generated test cases | Automated tests |
|---|---|
| Created by Llama3 or fallback content | Written in TypeScript |
| Saved as plain text | Executed by Playwright |
| Useful for review and planning | Useful for repeatable validation |
| May require human refinement | Contains exact locators and assertions |
| Does not prove execution | Produces pass/fail results |

A good QA workflow is:

1. Generate candidate cases with AI.
2. Review them manually.
3. Remove duplicates or irrelevant cases.
4. Prioritize cases.
5. Convert selected cases to Playwright tests.
6. Run and maintain the automated suite.

---

## 21. Add a new functional test

Open:

```text
tests/functional/form.spec.ts
```

Add a test inside the existing `test.describe` block:

```typescript
test('name field accepts a hyphenated name', async ({ page }) => {
  const sample = new SamplePage(page);
  await sample.nameInput().fill('Asha-Sharma');
  await expect(sample.nameInput()).toHaveValue('Asha-Sharma');
});
```

Run only this test:

```powershell
npx playwright test -g "hyphenated name"
```

---

## 22. Add a new non-functional test

Example desktop overflow check:

```typescript
test('page has no major horizontal overflow', async ({ page }) => {
  await new SamplePage(page).goto();

  const sizes = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth
  }));

  expect(sizes.documentWidth).toBeLessThanOrEqual(
    sizes.viewportWidth + 5
  );
});
```

This checks whether the page is significantly wider than the viewport.

---

## 23. Enable additional browsers

Update `playwright.config.ts`:

```typescript
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] }
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] }
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] }
  }
]
```

Install the browsers:

```powershell
npx playwright install
```

Run all browser projects:

```powershell
npx playwright test
```

Run one browser:

```powershell
npx playwright test --project=firefox
```

---

## 24. Troubleshooting

### Problem: `npm` is not recognized

Cause: Node.js is missing or not added to `PATH`.

Resolution:

1. Install Node.js.
2. Close and reopen PowerShell.
3. Run `node --version` and `npm --version`.

### Problem: Playwright browser executable is missing

Error may mention that the executable does not exist.

Resolution:

```powershell
npx playwright install chromium
```

### Problem: Ollama is not reachable

Resolution:

```powershell
ollama serve
```

Then verify:

```powershell
npm run check:ollama
```

Also confirm:

```env
OLLAMA_BASE_URL=http://127.0.0.1:11434
```

### Problem: Llama3 model is missing

Resolution:

```powershell
ollama pull llama3
ollama list
```

### Problem: Test-case generation uses fallback cases

This happens when Ollama cannot be reached or generation fails.

Check:

1. Ollama is running.
2. `llama3` appears in `ollama list`.
3. `.env` contains the correct base URL and model.
4. `npm run check:ollama` succeeds.

### Problem: Performance test fails

Possible causes:

- Slow internet
- Public site under load
- Third-party resources
- Threshold too strict

Collect several measurements before changing:

```env
PERFORMANCE_THRESHOLD_MS=12000
```

Use a threshold suitable for the actual test environment.

### Problem: Locator failure

The public page may have changed.

Use Playwright code generation to inspect new locators:

```powershell
npx playwright codegen https://www.globalsqa.com/samplepagetest/
```

Prefer locators in this order:

1. `getByRole`
2. `getByLabel`
3. `getByPlaceholder`
4. Stable test ID
5. Stable CSS selector as a fallback

### Problem: Console-error or network-failure test fails

Public websites often load advertisements and third-party resources. Review the exact failing URL or console message before deciding whether it is a product defect.

Avoid ignoring all errors. Filter only known, documented, non-critical third-party issues.

---

## 25. Recommended execution sequence

Use this sequence after cloning or extracting the project:

```powershell
npm install
npx playwright install chromium
Copy-Item .env.example .env
ollama pull llama3
npm run check:ollama
npm run generate:testcases
npm run test:functional
npm run test:nonfunctional
npm run report
```

For normal daily execution after setup:

```powershell
npm run generate:testcases
npm test
npm run report
```

You do not need to regenerate AI test cases before every Playwright run unless the requirements or target page changed.

---

## 26. Expected project outputs

### AI or fallback test cases

```text
generated/test-cases.txt
```

### HTML report

```text
playwright-report/index.html
```

### Failure artifacts

Depending on the failure and retry configuration, Playwright may create:

```text
test-results/
```

This can include:

- Screenshots
- Videos
- Trace files
- Error context

---

## 27. Suggested future enhancements

The project can be extended with:

- Page Object Model classes for each logical section
- JSON or CSV AI output with schema validation
- Automatic conversion of approved AI cases into test skeletons
- Accessibility testing with `@axe-core/playwright`
- API tests
- Visual-regression tests
- GitHub Actions CI execution
- Allure reporting
- Multiple environments such as QA, staging, and production
- Secure test-data generation
- Test-result summaries produced by a local LLM

AI-generated content should always be reviewed before it is treated as an approved test specification or executable test.

---

## 28. Final learning summary

After completing this tutorial, you should understand:

- How Playwright and TypeScript work together
- How a local Ollama server exposes an HTTP API
- How Llama3 generates test-case ideas from a QA prompt
- How the project saves output to a text file
- How functional and non-functional tests differ
- How helper classes improve locator maintenance
- How to execute, debug, and report Playwright tests
- Why AI generation and deterministic test execution are kept separate
