import type { APIRequestContext } from '@playwright/test';
import { settings } from './settings';

// Playwright's APIRequestContext makes the HTTP POST from Node, not from the page.
export async function askOllama(request: APIRequestContext, prompt: string): Promise<string> {
  const endpoint = new URL('/api/generate', settings.ollamaBaseUrl).toString();
  let response;
  try {
    response = await request.post(endpoint, {
      headers: { 'Content-Type': 'application/json' },
      data: {
        model: settings.model,
        prompt,
        stream: false,
        options: { temperature: 0.1, num_predict: 600 },
      },
      timeout: settings.ollamaTimeoutMs,
    });
  } catch (error) {
    throw new Error(`Ollama POST failed at ${endpoint}. Check that Ollama is running and the timeout is sufficient.`, { cause: error });
  }
  if (!response.ok()) {
    throw new Error(`Ollama HTTP ${response.status()}: ${(await response.text()).slice(0, 1000)}. Run: ollama pull ${settings.model}`);
  }
  // stream:false returns one JSON object; otherwise Ollama returns NDJSON chunks.
  const body: unknown = await response.json();
  if (!body || typeof body !== 'object' || !('response' in body) ||
      typeof body.response !== 'string' || !body.response.trim()) {
    throw new Error('Ollama returned no non-empty response string. Inspect the server/model logs.');
  }
  return body.response;
}
