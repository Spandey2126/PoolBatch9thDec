# GlobalSQA Playwright + Ollama Llama3 Project

This beginner-friendly project automates `https://www.globalsqa.com/samplepagetest/` using Playwright and TypeScript. It also connects to a locally installed Ollama server and uses the `llama3` model to generate functional and non-functional test cases in `generated/test-cases.txt`.

## Prerequisites

1. Node.js 18 or newer
2. npm
3. Ollama installed locally
4. Llama3 downloaded locally:

```bash
ollama pull llama3
```

Verify Ollama:

```bash
ollama list
```

## Setup

```bash
npm install
npx playwright install chromium
```

Create the environment file:

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS/Linux:

```bash
cp .env.example .env
```

## Generate test cases with Llama3

Make sure Ollama is running, then execute:

```bash
npm run check:ollama
npm run generate:testcases
```

Output:

```text
generated/test-cases.txt
```

If Ollama is not reachable, the generator writes a built-in set of test cases instead of failing.

## Run tests

```bash
npm test
npm run test:functional
npm run test:nonfunctional
npm run test:headed
npm run report
```

## Project structure

```text
globalsqa-playwright-ollama/
├── generated/test-cases.txt
├── src/
│   ├── ai/
│   │   ├── check-ollama.ts
│   │   ├── generate-test-cases.ts
│   │   ├── ollama-client.ts
│   │   └── static-test-cases.ts
│   └── utils/form-helpers.ts
├── tests/
│   ├── functional/form.spec.ts
│   └── non-functional/quality.spec.ts
├── uploads/sample-upload.txt
├── .env.example
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Notes

- The target is a public demo page and its labels or controls may change. The helper class uses label-based locators with fallback selectors.
- Some tests skip themselves when an optional control such as file upload, alert, checkbox or radio button is absent.
- Non-functional performance results depend on internet speed and the target server. Change `PERFORMANCE_THRESHOLD_MS` in `.env` when needed.
- Set `USE_AI_FOR_TEST_DATA=true` only if you later add runtime AI test-data generation. Current automated tests remain deterministic and do not require Ollama.
