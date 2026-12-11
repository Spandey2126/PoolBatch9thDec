# Validation performed when preparing this ZIP

Date: 9 November 2026.

- Dependency installation succeeded; package-lock.json is included for `npm ci`.
- `npm run typecheck` passed.
- `npx playwright test --list` discovered both the AI workflow and browser-only diagnostic.
- Retrieved the GlobalSQA homepage HTML and inspected its `.price_table_holder` markup to establish the four groups and 23-link baseline.
- Verified the compiled Ollama client against a temporary local HTTP mock server using the real Playwright APIRequestContext. Checked POST method, `/api/generate` path, `llama3:latest` model, URL in prompt, `stream: false`, successful response extraction, HTTP 404 failure, and empty-response rejection. Mock text was only transport-test evidence, not real Llama 3 output; no mock fallback is included in the project.

## Execution limits

The full live end-to-end test was not run in the preparation environment. A local Ollama/Llama 3 instance was unavailable, and the Playwright Chromium download returned an invalid/truncated archive. HTML inspection does not prove browser visibility. Run the documented installation commands and `npm test` on your computer to validate the actual model and browser together. The public website can change after this baseline date.
