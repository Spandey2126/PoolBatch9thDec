# Playwright TypeScript with local Ollama / Llama 3

This simple project sends a navigation prompt to `llama3:latest` with HTTP **POST**, prints the actual response using `console.log`, then navigates Chromium to https://www.globalsqa.com/demo-site/.

## Install

Install Node.js 22+ from https://nodejs.org/ and Ollama from https://ollama.com/download. Extract this ZIP and open its project folder in VS Code or a terminal.

```powershell
ollama pull llama3:latest
ollama list
npm ci
npx playwright install chromium
```

Ensure Ollama is running. If the desktop application is not already serving it, run `ollama serve` in a separate terminal. An address-in-use message usually means it is already running.

Optional: copy `.env.example` to `.env` (`Copy-Item .env.example .env` in PowerShell, or `cp .env.example .env` on macOS/Linux).

```dotenv
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3:latest
OLLAMA_TIMEOUT_MS=180000
TARGET_URL=https://www.globalsqa.com/demo-site/
```

## Run

```powershell
npm run typecheck
npm test
```

Use `npm run test:headed` to see Chromium. Use `npm run report` to open the HTML test report.

## How it works

1. `tests/ollama-navigation.spec.ts` builds a prompt containing the target URL.
2. `src/ollama-client.ts` uses Playwright's Node-side `request.post()` to call `http://127.0.0.1:11434/api/generate` with JSON:

```json
{
  "model": "llama3:latest",
  "prompt": "We are navigating to https://www.globalsqa.com/demo-site/ using Playwright with TypeScript...",
  "stream": false,
  "options": { "temperature": 0.1, "num_predict": 600 }
}
```

3. `stream: false` returns one JSON object. The client checks HTTP status, parses JSON, validates the `response` string, and returns it.
4. The test prints that string with `console.log`.
5. Playwright opens the real URL and checks the navigation HTTP response.

Llama 3 supplies text assistance; Playwright performs browser navigation. Generated text is never executed as code. No tab visibility checks are included in this simplified example.

## Files

- `tests/ollama-navigation.spec.ts`: prompt, console output, browser navigation.
- `src/ollama-client.ts`: POST call and response/error handling.
- `src/settings.ts`: environment settings.
- `playwright.config.ts`: Chromium, timeouts, console/HTML reporters.
- `package-lock.json`: dependency versions for `npm ci`.

## Troubleshooting

- Connection refused: start Ollama and confirm the base URL/port.
- Model not found: run `ollama pull llama3:latest`.
- Slow response: increase `OLLAMA_TIMEOUT_MS` to `300000`.
- Missing browser: run `npx playwright install chromium`. Linux may need `npx playwright install --with-deps chromium`.
- Website HTTP error/timeouts: check site availability and your proxy/network.
- PowerShell script policy error: use `npm.cmd` and `npx.cmd`, or Command Prompt.

Node and Ollama should run on the same host for the default loopback URL. Model weights, node_modules, and Chromium are downloaded during installation and are not bundled. Local inference requires no cloud API key; website access requires internet.

## Validation

TypeScript and test discovery are checked during preparation. The shared POST client previously passed a local mock-server check for POST payload, response parsing, and error handling. Full execution with real Llama 3 and Chromium must be performed locally; the preparation environment has no running Llama 3 and its browser download failed.
