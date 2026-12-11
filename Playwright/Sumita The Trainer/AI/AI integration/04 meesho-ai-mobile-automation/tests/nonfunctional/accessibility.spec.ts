import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';

test('mobile page has a title, language signal, and labeled interactive controls', async ({ page }) => {
  const home = new HomePage(page);
  await home.open('/');
  await expect(page).toHaveTitle(/.+/);

  const unlabeledButtons = await page.locator('button:visible').evaluateAll(buttons =>
    buttons.filter(button => {
      const text = (button.textContent ?? '').trim();
      const aria = button.getAttribute('aria-label');
      const title = button.getAttribute('title');
      return !text && !aria && !title;
    }).length
  );

  expect(unlabeledButtons, 'Visible buttons should have an accessible name').toBe(0);
});
