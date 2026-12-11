import { test } from '@playwright/test';
import { settings } from '../src/settings';
import { checkDemoLinks } from '../src/check-demo-links';

test('diagnostic: website visibility without Ollama', async ({ page }) => {
  const response = await page.goto(settings.targetUrl, { waitUntil: 'domcontentloaded' });
  if (!response?.ok()) throw new Error(`Website HTTP ${response?.status() ?? 'no response'}`);
  await checkDemoLinks(page);
});
