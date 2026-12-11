# GlobalSQA + Playwright TypeScript + local Llama 3

A beginner-friendly runnable project that:

1. Sends a prompt containing `https://www.globalsqa.com/demo-site/` and the requirement to check all demo tabs/links to **`llama3:latest`**, using **HTTP POST** to Ollama.
2. Displays the model's response in the terminal with `console.log` and attaches it to the Playwright report.
3. Opens the real website with Chromium and asserts that all expected demo links are visible.

**What “AI assistance” means:** Llama 3 supplies test guidance. A plain Ollama generation call cannot navigate a website. Playwright performs navigation and assertions using reviewed TypeScript; generated text is not executed as code, and AI claims never determine pass/fail. The prompt describes the requested browser task before Playwright executes it.

## Scope: what are “all tabs” on this URL?

The homepage has demo link buttons, rather than a set of ARIA tab widgets. This project checks all **23 demo links across four groups**, including the Last Step group. The baseline below was obtained from the page HTML on 9 November 2026.

| Group | Expected visible links |
|---|---|
| First Step | Tabs, Slider, ToolTip, AlertBox, DialogBox, ProgressBar |
| Second Step | Frames, Windows, Accordion, DropDown, AutoComplete, SelectElements |
| Third Step | Sorting, Spinner, Toolbar, DatePicker, DragAndDrop, DraggableBox |
| Last Step | SamplePage, AngularJS Site, Content Mangement, E-CommerceSite, PhotographySite |

`Content Mangement` preserves the website's spelling. Some Last Step links have empty destinations. This is a **visibility** test: it does not click links, validate destinations, test every linked demo, or enter the tabs inside the Accordion And Tabs demo. Header menus and footer links are outside the component-table scope.

`toBeVisible()` means a rendered element with a non-empty bounding box and no hidden visibility. It does not require the element to be in the current viewport, unobscured, or clickable. Below-the-fold links can therefore pass. Missing groups, missing links, unexpected counts, and hidden links fail the test.

## 1. Prerequisites

- Windows 10/11, macOS, or a supported Linux distribution.
- Node.js **22 or newer**, preferably a current LTS version: https://nodejs.org/
- Ollama desktop application/runtime: https://ollama.com/download
- VS Code is optional: https://code.visualstudio.com/
- Internet for npm packages, the initial model/browser downloads, and GlobalSQA.
- Sufficient disk and RAM for Llama 3. The usual quantized 8B model download is several GB; 16 GB system RAM is a practical starting point. CPU-only generation can be slow. Model size and memory use depend on the downloaded model variant.

The ZIP contains source and a dependency lockfile. It does not bundle Node.js, npm packages, browsers, Ollama, or model weights. Inference runs locally; the demo website still requires internet.

## 2. Install and prepare Ollama

Install Ollama, then open a new terminal:

```powershell
ollama --version
ollama pull llama3:latest
ollama list
```

Confirm that `llama3:latest` appears. If already downloaded, the pull reuses cached layers when possible.

Ollama normally runs in the background after installation. If it is not running, open another terminal and run:

```powershell
ollama serve
```

Leave that terminal running. If you see “address already in use”, an Ollama instance may already be listening on port 11434; do not start a second instance. The default endpoint is `http://127.0.0.1:11434`.

Optional interactive smoke check:

```powershell
ollama run llama3:latest "Explain Playwright in one sentence."
```

No cloud API key is required for this local model call. Keep the default loopback URL when running Node and Ollama on the same computer. In WSL or containers, `127.0.0.1` refers to that environment, so either run both in the same environment or configure a reachable local host address.

## 3. Extract and install the project

Extract the ZIP completely, open the `globalsqa-playwright-ollama` folder in VS Code, and open its terminal. Verify the folder contains `package.json`.

```powershell
node --version
npm --version
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

For macOS/Linux, use `cp .env.example .env` instead of `Copy-Item`. Linux may need browser OS dependencies: `npx playwright install --with-deps chromium` (the OS package installation may require administrator privileges).

If PowerShell blocks `npm.ps1` due to execution policy, use `npm.cmd` and `npx.cmd`, or open Command Prompt. You do not need to change the machine's execution policy for this project.

## 4. Configuration

The `.env` file contains:

```dotenv
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3:latest
OLLAMA_TIMEOUT_MS=180000
TARGET_URL=https://www.globalsqa.com/demo-site/
```

| Setting | Purpose |
|---|---|
| `OLLAMA_BASE_URL` | Ollama server origin; `/api/generate` is added by the client |
| `OLLAMA_MODEL` | Exact installed tag; defaults to the requested `llama3:latest` |
| `OLLAMA_TIMEOUT_MS` | Maximum wait for a model response; increase to `300000` on a slow CPU |
| `TARGET_URL` | Browser target and the URL included in the prompt |

Defaults also work without `.env`. Changing the target URL requires adjusting the page locators and expected inventory. The test timeout automatically includes the Ollama timeout plus two minutes for browser work. The project uses one worker and no retries to avoid repeated model calls.

## 5. Run the requested end-to-end flow

Make sure Ollama is running and the model is downloaded:

```powershell
npm run typecheck
npm test
```

Watch the browser instead of running headless:

```powershell
npm run test:headed
```

View the report after a run:

```powershell
npm run report
```

Illustrative console output (actual model wording varies):

```text
--- PROMPT SENT TO OLLAMA ---
You are assisting a QA engineer using Playwright and TypeScript.
Task: Navigate to https://www.globalsqa.com/demo-site/ ...
--- LLAMA 3 RESPONSE ---
Scope the locators to the component table and assert each expected link is visible...
--- END RESPONSE ---
[Visibility] First Step / Tabs: true
[Visibility] First Step / Slider: true
...
```

The Playwright runner prints the final pass/fail result. If Ollama fails, the end-to-end test fails before browser navigation; it never silently substitutes a canned AI answer.

To isolate website issues from Ollama issues, use the separate diagnostic:

```powershell
npm run test:browser
```

That command checks the real website without an AI call. It is not the requested full AI workflow. Running bare `npx playwright test` runs both spec files; `npm test` runs just the intended end-to-end spec.

## 6. Project structure

```text
globalsqa-playwright-ollama/
  .env.example
  .gitignore
  package.json
  package-lock.json
  playwright.config.ts
  tsconfig.json
  README.md
  src/
    settings.ts          Environment configuration and timeout validation
    demo-links.ts        Explicit expected inventory of 23 links
    prompt.ts            Prompt describing URL, scope, and visibility checks
    ollama-client.ts     POST request, status checks, response parsing
    check-demo-links.ts  Reusable deterministic browser assertions
  tests/
    demo-tabs.spec.ts    POST -> console response -> browser checks
    browser-only.spec.ts Website-only diagnostic
  docs/
    WALKTHROUGH.md       Detailed code explanation and raw POST examples
    VALIDATION.md        What was verified while preparing the ZIP
```

Generated locally after execution: `playwright-report/` and `test-results/`. The HTML report includes the model-response attachment; failing browser runs retain traces and screenshots. These outputs and `.env` are excluded from Git.

## 7. Troubleshooting

| Symptom | Action |
|---|---|
| Connection refused / Ollama POST failed | Start Ollama, verify `OLLAMA_BASE_URL`, and check local port 11434 |
| HTTP 404 with model-not-found text | Run `ollama pull llama3:latest`; compare `ollama list` with `.env` |
| Model response timeout | Increase `OLLAMA_TIMEOUT_MS`; close memory-heavy apps; warm the model with `ollama run` |
| JSON parsing or empty-response error | Verify the server is Ollama and the endpoint is `/api/generate`; keep `stream: false` |
| Chromium executable missing | Run `npx playwright install chromium` from the project folder |
| Website returns 403/429/5xx or times out | Check the URL manually, network/proxy restrictions, and site availability; rerun later |
| Link count or label assertion fails | Inspect the report and current website; update `src/demo-links.ts` only after reviewing a real site change |
| Hidden link assertion fails | Run headed and inspect the page/report; do not add `:visible` to filter away failing elements |
| Corporate TLS/proxy problems | Use your organization's supported certificate/proxy configuration; do not disable TLS verification |

## References

- Playwright: https://playwright.dev/docs/intro
- Ollama API: https://docs.ollama.com/api/introduction
- Ollama generate endpoint: https://docs.ollama.com/api/generate
- Target: https://www.globalsqa.com/demo-site/
