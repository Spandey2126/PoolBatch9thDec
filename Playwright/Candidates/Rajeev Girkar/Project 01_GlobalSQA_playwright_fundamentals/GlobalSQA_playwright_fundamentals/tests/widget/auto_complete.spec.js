import { test, expect } from '@playwright/test';
import { AutoCompletePage } from '../../pages/auto-complete.page';

test.beforeEach(async ({ page }) => {
    await new AutoCompletePage(page).goto();
});

test('AC-01 Verify suggestions appear while typing', async ({ page }) => {
    const autoCompletePage = new AutoCompletePage(page);

    await autoCompletePage.search('a');

    await expect(autoCompletePage.suggestions).not.toHaveCount(0);
});

test('AC-02 Verify suggestion selection', async ({ page }) => {
    const autoCompletePage = new AutoCompletePage(page);

    await autoCompletePage.search('a');
    await autoCompletePage.selectFirstSuggestion();

    await expect(autoCompletePage.input).toHaveValue('anders');
});

test('AC-03 Verify selected value populated', async ({ page }) => {
    const autoCompletePage = new AutoCompletePage(page);

    await autoCompletePage.search('a');
    await autoCompletePage.selectFirstSuggestion();

    await expect(autoCompletePage.input).toHaveValue('anders');
});

test('AC-04 Verify no suggestions for invalid text', async ({ page }) => {
    const autoCompletePage = new AutoCompletePage(page);

    await autoCompletePage.search('xyzabc');

    await expect(autoCompletePage.suggestions).toHaveCount(0);
});
