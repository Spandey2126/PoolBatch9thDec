# Code walkthrough and POST examples

## Execution order

`npm test` starts Playwright, which loads environment variables and the Chromium configuration. The test builds a prompt, sends it to local Ollama, logs the response, then navigates Chromium to GlobalSQA and checks the expected demo link inventory. Llama 3 is a text generator in this setup, not a browser agent.

## 1. Build the prompt

`src/prompt.ts` inserts the target URL and expected group/label inventory from `src/demo-links.ts`. It asks for a test plan and locator advice, explicitly says that the model has no browser access, and requests no claims of successful execution. You can edit this prompt to change the requested explanation. Changing the prompt alone does not change the test's assertions.

## 2. POST to Ollama

The central call in `src/ollama-client.ts` is:

```typescript
const response = await request.post(endpoint, {
  headers: { 'Content-Type': 'application/json' },
  data: {
    model: settings.model,
    prompt,
    stream: false,
    options: { temperature: 0.1, num_predict: 600 },
  },
  timeout: settings.ollamaTimeoutMs,
});
```

- `request` is Playwright's `APIRequestContext` fixture, provided automatically to the test. No Axios dependency is needed.
- `post()` explicitly uses HTTP POST. The URL defaults to `http://127.0.0.1:11434/api/generate`.
- `data` is serialized as JSON by Playwright.
- `model` selects `llama3:latest` locally.
- `prompt` supplies the instructions and page URL.
- `stream: false` requests one complete JSON response. Ollama's streaming mode returns multiple newline-delimited JSON records, which cannot be parsed as a single JSON object in the same way.
- `temperature: 0.1` reduces response variation but does not guarantee identical responses or correctness.
- `num_predict: 600` bounds generated tokens, not input tokens. Long advice can be truncated by this cap.
- `timeout` accommodates slower local hardware and cold model loading.

This call runs from Node.js. It is not browser JavaScript, so browser CORS restrictions do not apply. The prompt is sent to the configured Ollama host; with the default loopback address it stays on this computer. The target site is contacted independently by Chromium.

## 3. Parse and log the response

Ollama returns an object resembling this abbreviated example:

```json
{
  "model": "llama3:latest",
  "response": "Check each expected link with a visibility assertion...",
  "done": true
}
```

`await response.json()` converts JSON into a JavaScript value. TypeScript type declarations alone cannot prove that a remote response has the expected shape, so the client verifies at runtime that `response` is a non-empty string. `response.ok()` checks for a successful HTTP status before parsing.

The spec then calls:

```typescript
console.log('\n--- LLAMA 3 RESPONSE ---\n' + answer);
await testInfo.attach('llama3-response.txt', {
  body: answer,
  contentType: 'text/plain',
});
```

The terminal receives the actual generated text. The HTML report receives an attachment for later review. An HTTP error, connection failure, invalid JSON, or missing answer causes a test failure rather than a false pass.

## 4. Browser visibility checks

`page.goto(..., { waitUntil: 'domcontentloaded' })` loads the page without waiting for all advertising/network requests to stop. Retrying Playwright assertions then wait for the required DOM content.

Locators are scoped to `.price_table_holder` and its `.price_column` children, preventing matching similarly named links in navigation menus. A separate expected list detects links that disappear entirely. Counting only currently discovered visible links could incorrectly pass when a link is missing.

Each group has an exact expected link count. Each link uses its accessible name with `exact: true` and `includeHidden: true`; including hidden candidates lets the visibility assertion detect them. `expect.soft(...).toBeVisible()` records a hidden-link failure and continues checking other links. Structural count failures stop the check because subsequent locator results would be ambiguous. Any recorded soft failure still fails the test.

The final test verdict comes entirely from Playwright assertions, never the LLM response. The project does not parse or execute generated code.

## 5. Standalone POST smoke check: Windows PowerShell

This isolates Ollama connectivity without running a browser:

```powershell
$body = @{
  model = "llama3:latest"
  prompt = "Provide a Playwright TypeScript test plan to navigate to https://www.globalsqa.com/demo-site/ and check visibility of all demo tabs/links. You have no browser access; do not claim execution."
  stream = $false
} | ConvertTo-Json

$result = Invoke-RestMethod `
  -Uri "http://127.0.0.1:11434/api/generate" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body `
  -TimeoutSec 180

Write-Output $result.response
```

## 6. Standalone POST smoke check: macOS/Linux

```bash
curl --max-time 180 http://127.0.0.1:11434/api/generate \
  -X POST \
  -H 'Content-Type: application/json' \
  -d '{"model":"llama3:latest","prompt":"Provide a Playwright TypeScript plan to navigate to https://www.globalsqa.com/demo-site/ and check all demo tabs/links for visibility. Do not claim execution.","stream":false}'
```

The curl example prints the entire JSON object; the project's console output prints the extracted `response` string.
