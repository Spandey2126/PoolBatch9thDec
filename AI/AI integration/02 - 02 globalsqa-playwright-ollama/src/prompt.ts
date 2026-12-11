import { demoGroups } from './demo-links';

export function buildPrompt(url: string): string {
  return `You are assisting a QA engineer using Playwright and TypeScript.
Task: Navigate to ${url} and check visibility of all demo tabs/links on that page.
The homepage uses link buttons grouped in four columns, rather than ARIA tabs.
Expected groups and links: ${JSON.stringify(demoGroups)}
Describe a concise test plan with Playwright locator and assertion suggestions.
Scope checks to .price_table_holder and .price_column so header menu duplicates do not match.
Check every expected group and link, including links below the fold.
Use retrying visibility assertions; do not exclude hidden elements before checking them.
You have no browser access. Do not claim you visited the URL or that tests passed.
Playwright will execute the actual checks separately. Return guidance in plain text.`;
}
