# OrangeHRM AI-Integrated QE Lab

A beginner-friendly Playwright + TypeScript project for **performance**, **contract**, and **passive security** automation against the OrangeHRM public demo login page. Local AI integration uses **Ollama + Llama 3** to generate additional risk-based test ideas.

## Important safety note

Run security tests only against systems you own or are explicitly authorized to test. The included security suite is passive and non-destructive; it does not perform brute force, denial of service, exploitation, or data modification.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- Playwright Chromium
- Optional: Ollama with the `llama3` model

## Setup

```bash
cp .env.example .env
npm install
npx playwright install chromium
```

For local AI:

```bash
ollama serve
ollama pull llama3
npm run ai:check
npm run ai:generate
```

## Run tests

```bash
npm run test:performance
npm run test:contract
npm run test:security
npm test
```

Security headers are reported in audit mode by default. Set `SECURITY_ENFORCE_HEADERS=true` in `.env` to make missing minimum headers fail the test.

Run AI generation followed by all tests:

```bash
npm run test:all
```

Open the HTML report:

```bash
npm run report
```

See `docs/Execution-Guide.docx` for full installation, execution, troubleshooting, architecture, thresholds, and extension guidance.
