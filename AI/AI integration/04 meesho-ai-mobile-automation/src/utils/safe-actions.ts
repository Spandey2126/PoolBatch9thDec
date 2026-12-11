import { Page } from '@playwright/test';

/**
 * Guardrail: this starter project intentionally blocks checkout/payment-like actions.
 * Extend only in an authorized test environment with synthetic data.
 */
const blockedTerms = ['buy now', 'place order', 'pay now', 'confirm payment', 'submit otp'];

export async function safeClickByText(page: Page, text: string): Promise<void> {
  const normalized = text.toLowerCase().trim();
  if (blockedTerms.some(term => normalized.includes(term))) {
    throw new Error(`Blocked potentially transactional action: ${text}`);
  }
  await page.getByText(text, { exact: false }).first().click();
}
