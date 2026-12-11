# OrangeHRM Playwright TypeScript POM Framework

A beginner-friendly UI automation project that demonstrates the **Page Object Model (POM)** using:

- Playwright Test
- TypeScript
- Page Object classes
- Custom fixtures
- JSON test data
- Environment variables
- HTML reporting

Sample application: https://opensource-demo.orangehrmlive.com/

> Demo credentials commonly displayed by OrangeHRM: `Admin` / `admin123`. Because this is a public demo, data and UI may change at any time.

---

## 1. What is Page Object Model?

Page Object Model keeps page locators and page actions in separate classes.

Without POM, a test usually contains selectors, clicks, input steps, and assertions together. As the project grows, those tests become difficult to maintain.

With POM:

- `LoginPage.ts` contains login-page locators and actions.
- `DashboardPage.ts` contains dashboard locators and actions.
- `MyInfoPage.ts` contains My Info locators and actions.
- Test files describe the business scenario.

Example:

```ts
await loginPage.open();
await loginPage.login('Admin', 'admin123');
await dashboardPage.assertLoaded();
```

The test reads like a user workflow, while selector details stay inside page classes.

---

## 2. Project Structure

```text
orangehrm-playwright-pom/
├── src/
│   ├── fixtures/
│   │   └── testFixtures.ts
│   ├── pages/
│   │   ├── DashboardPage.ts
│   │   ├── LoginPage.ts
│   │   └── MyInfoPage.ts
│   └── utils/
│       └── credentials.ts
├── test-data/
│   └── loginData.json
├── tests/
│   ├── dashboard.spec.ts
│   ├── login.spec.ts
│   └── my-info.spec.ts
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

---

## 3. Prerequisites

Install:

1. Node.js 18 or newer
2. Visual Studio Code
3. Git, optional

Check installation:

```bash
node --version
npm --version
```

---

## 4. Installation Steps

### Step 1: Extract the ZIP

Extract the downloaded project and open the folder in Visual Studio Code.

### Step 2: Open a terminal

In VS Code, select **Terminal > New Terminal**.

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Install the Playwright browser

```bash
npx playwright install chromium
```

### Step 5: Create the environment file

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Windows Command Prompt:

```cmd
copy .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

The `.env` file contains:

```env
BASE_URL=https://opensource-demo.orangehrmlive.com
ORANGEHRM_USERNAME=Admin
ORANGEHRM_PASSWORD=admin123
```

---

## 5. Run Tests

Run all tests:

```bash
npm test
```

Run tests with the browser visible:

```bash
npm run test:headed
```

Run Playwright UI mode:

```bash
npm run test:ui
```

Run debug mode:

```bash
npm run test:debug
```

Run one page test suite:

```bash
npm run test:login
npm run test:dashboard
npm run test:myinfo
```

Open the HTML report:

```bash
npm run report
```

---

## 6. Page-by-Page Explanation

### Login Page

File: `src/pages/LoginPage.ts`

Responsibilities:

- Open the login page
- Enter username and password
- Click Login
- Validate invalid-credential error
- Validate required-field messages

Related tests: `tests/login.spec.ts`

Covered scenarios:

- Valid login
- Invalid username
- Invalid password
- Empty username and password

### Dashboard Page

File: `src/pages/DashboardPage.ts`

Responsibilities:

- Confirm dashboard URL and heading
- Validate user menu
- Verify dashboard widgets
- Navigate to My Info

Related tests: `tests/dashboard.spec.ts`

### My Info Page

File: `src/pages/MyInfoPage.ts`

Responsibilities:

- Confirm Personal Details page is loaded
- Expose first, middle, and last name fields
- Read current employee name
- Expose Save button for future update scenarios

Related tests: `tests/my-info.spec.ts`

The sample does not change employee data because the site is a shared public demo.

---

## 7. Understanding the Custom Fixture

File: `src/fixtures/testFixtures.ts`

The fixture creates page objects and makes them directly available in each test:

```ts
test('example', async ({ loginPage, dashboardPage }) => {
  await loginPage.open();
  await loginPage.login('Admin', 'admin123');
  await dashboardPage.assertLoaded();
});
```

This avoids repeating:

```ts
const loginPage = new LoginPage(page);
const dashboardPage = new DashboardPage(page);
```

in every test.

---

## 8. Understanding Test Data

File: `test-data/loginData.json`

Invalid login combinations are stored outside the test code. The test loops through them:

```ts
for (const user of loginData.invalidUsers) {
  test(`shows error for ${user.name}`, async ({ loginPage }) => {
    await loginPage.login(user.username, user.password);
    await loginPage.assertInvalidCredentials();
  });
}
```

This is called data-driven testing.

---

## 9. Playwright Configuration

File: `playwright.config.ts`

Important settings:

- `testDir`: location of tests
- `baseURL`: common application URL
- `trace`: records diagnostic information on first retry
- `screenshot`: captures failures
- `video`: keeps video for failures
- `reporter`: console and HTML reports
- `projects`: Chromium browser configuration

---

## 10. How to Add a New Page Object

Example: Add a Leave page.

1. Create `src/pages/LeavePage.ts`.
2. Add locators in the constructor.
3. Add page actions such as `openLeaveList()`.
4. Add the page object to `PomFixtures` in `testFixtures.ts`.
5. Create `tests/leave.spec.ts`.
6. Run `npx playwright test tests/leave.spec.ts`.

Suggested template:

```ts
import { expect, Locator, Page } from '@playwright/test';

export class LeavePage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Leave' });
  }

  async assertLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }
}
```

---

## 11. Locator Best Practices

Preferred order:

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()`
5. Stable CSS attributes

Avoid long XPath expressions and selectors based on element position whenever possible.

Use Playwright code generation to study locators:

```bash
npm run codegen
```

Review generated locators before using them in a framework.

---

## 12. Common Beginner Problems

### Browser executable is missing

Run:

```bash
npx playwright install chromium
```

### Login fails

The public demo may have reset or be temporarily unavailable. Check the credentials shown on the login page and update `.env`.

### Locator fails

The OrangeHRM UI may have changed. Run:

```bash
npm run codegen
```

Then inspect the new element and update only the relevant page class.

### Tests are slow or unstable

Avoid fixed waits such as:

```ts
await page.waitForTimeout(5000);
```

Use Playwright assertions because they automatically wait:

```ts
await expect(locator).toBeVisible();
```

---

## 13. Learning Exercises

1. Add a logout method to `DashboardPage`.
2. Add validation for the OrangeHRM logo.
3. Add a test for password masking.
4. Add a My Info side-menu check.
5. Add Firefox and WebKit projects.
6. Create a reusable authenticated storage state.
7. Add tags such as `@smoke` and `@regression`.
8. Add CI execution using GitHub Actions.

---

## 14. Expected Test Flow

```text
Login Page
  -> valid or invalid login validation

Valid Login
  -> Dashboard Page
  -> dashboard validation
  -> click My Info
  -> Personal Details validation
```

This simple flow demonstrates how page classes collaborate while tests remain readable.

---

## 12. GitHub Actions CI/CD Integration

This project includes the workflow:

```text
.github/workflows/playwright.yml
```

The workflow automatically runs the Playwright test suite when code is:

- Pushed to `main`, `master`, or `develop`
- Submitted in a pull request targeting those branches
- Started manually from the GitHub Actions page

### What the workflow does

1. Checks out the repository.
2. Configures Node.js 20.
3. Installs project dependencies.
4. Installs Chromium and required Linux packages.
5. Runs the Chromium Playwright tests.
6. Uploads the HTML report after every run.
7. Uploads screenshots, videos, and traces when a test fails.

### Optional repository secrets

In GitHub, open:

```text
Repository > Settings > Secrets and variables > Actions
```

Create these repository secrets:

```text
ORANGEHRM_USERNAME
ORANGEHRM_PASSWORD
```

The public demo credentials are used as fallback values. For real projects, remove fallback credentials and always use encrypted GitHub secrets.

### Run the CI command locally

```bash
npm run test:ci
```

For complete setup and troubleshooting instructions, see:

```text
GITHUB_CI_CD_GUIDE.docx
GITHUB_CI_CD_GUIDE.txt
```
