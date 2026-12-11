# Execution Guide

## 1. Purpose

This project tests `https://demo.owasp-juice.shop/#/` using Playwright and TypeScript, with local Llama 3 through Ollama. It includes safe performance baselines, API contract checks, and passive security validations.

## 2. Prerequisites

- Windows 10/11, macOS, or Linux
- Node.js 20 or later
- npm 10 or later
- Git (optional)
- Ollama installed locally
- Llama 3 downloaded through Ollama
- Internet access for the public demo and initial npm/Playwright installation

## 3. Installation

1. Extract the ZIP.
2. Open a terminal in the project folder.
3. Copy `.env.example` to `.env`.
4. Run `npm install`.
5. Run `npx playwright install chromium`.
6. Install the model with `ollama pull llama3`.
7. Start Ollama with `ollama serve` if it is not already running.
8. Confirm the model with `ollama list`.

## 4. Configuration

Edit `.env`:

- `BASE_URL`: target URL without the `/#/` fragment
- `OLLAMA_URL`: default `http://127.0.0.1:11434`
- `OLLAMA_MODEL`: default `llama3`
- `PERF_NAVIGATION_MS`: navigation threshold
- `PERF_API_MS`: API response threshold
- `PERF_CONCURRENT_USERS`: read-only concurrency, capped at 10
- `ALLOW_PUBLIC_DEMO_TESTS`: must be `true` for the official public demo

## 5. Run commands

- `npm run test:smoke`
- `npm run test:performance`
- `npm run test:contract`
- `npm run test:security`
- `npm run ai:generate`
- `npm run test:all`
- `npm run report`
- `npm run typecheck`

## 6. AI workflow

The AI script sends a constrained prompt to local Ollama. Llama 3 returns additional low-risk test ideas as JSON. The file is stored at `reports/ai-generated/test-ideas.json`. Generated ideas are not executed automatically; review them before implementation.

## 7. Test coverage

### Performance

- Browser navigation timing
- Product-search API response time
- Small, capped, read-only concurrent request burst

Playwright provides response-time baselines, not production load testing. Use k6, JMeter, or Gatling for sustained load, soak, spike, and capacity testing.

### Contract

- HTTP status and content type
- Stable response envelope
- Product object data types and required fields
- Empty-query behavior

### Security

- HTTPS verification
- Security-header checks
- CORS wildcard plus credentials check
- Stack-trace leakage check
- Mixed-content detection
- Cookie flag review

Some security checks may fail intentionally because Juice Shop is deliberately vulnerable. Treat failures as findings, not necessarily framework defects.

## 8. Reports

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- Traces/screenshots/videos: `test-results/`
- AI ideas: `reports/ai-generated/test-ideas.json`

## 9. Troubleshooting

- Ollama connection error: run `ollama serve` and verify `OLLAMA_URL`.
- Model missing: run `ollama pull llama3`.
- Browser missing: run `npx playwright install chromium`.
- Public target blocked: set `ALLOW_PUBLIC_DEMO_TESTS=true` only for the official demo.
- Contract failure: inspect the response and update the Zod schema only after confirming an intentional API change.
- Performance failure: rerun on a stable network and tune thresholds based on an agreed baseline.

## 10. Responsible use

Use this framework only on systems you own or are explicitly authorized to test. Keep concurrency low on the public demo. Do not add brute-force, denial-of-service, destructive, credential-stuffing, or exploit-delivery tests.
