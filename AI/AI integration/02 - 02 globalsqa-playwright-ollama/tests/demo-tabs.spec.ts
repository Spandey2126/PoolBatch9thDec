import { test } from '@playwright/test';
import { settings } from '../src/settings';
import { buildPrompt } from '../src/prompt';
import { askOllama } from '../src/ollama-client';
import { checkDemoLinks } from '../src/check-demo-links';

test('POST prompt to Llama 3, log response, and verify all demo links', async ({ request, page }, testInfo) => {
  await test.step('1. Send navigation/visibility prompt to local Ollama using POST', async () => {
    const prompt = buildPrompt(settings.targetUrl);
    console.log('\n--- PROMPT SENT TO OLLAMA ---\n' + prompt);
    const answer = await askOllama(request, prompt);
    console.log('\n--- LLAMA 3 RESPONSE ---\n' + answer + '\n--- END RESPONSE ---');
    await testInfo.attach('llama3-response.txt', { body: answer, contentType: 'text/plain' });
  });

  await test.step('2. Navigate and check all demo tab/link visibility', async () => {
    const response = await page.goto(settings.targetUrl, { waitUntil: 'domcontentloaded' });
    if (!response || !response.ok()) {
      throw new Error(`Website navigation failed: HTTP ${response?.status() ?? 'no response'}`);
    }
    await checkDemoLinks(page);
  });
});
