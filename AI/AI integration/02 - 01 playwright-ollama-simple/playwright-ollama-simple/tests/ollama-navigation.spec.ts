import { test, expect } from '@playwright/test';
import { settings } from '../src/settings';
import { askOllama } from '../src/ollama-client';

test('POST navigation prompt to Ollama and log the response', async ({ request, page }) => {
  const prompt = `We are navigating to ${settings.targetUrl} using Playwright with TypeScript. Explain briefly how to navigate to this URL. You have no browser access; do not claim that you visited it.`;
  console.log('Prompt sent to Ollama:', prompt);
  const answer = await askOllama(request, prompt);
  console.log('\nLLAMA 3 RESPONSE:\n' + answer);

  // Playwright performs the actual navigation after the AI response is logged.
  const response = await page.goto(settings.targetUrl, { waitUntil: 'domcontentloaded' });
  expect(response, 'Navigation must return a response').not.toBeNull();
  expect(response!.ok(), `Website HTTP status: ${response!.status()}`).toBeTruthy();
  console.log('Browser navigated to:', page.url());
});
