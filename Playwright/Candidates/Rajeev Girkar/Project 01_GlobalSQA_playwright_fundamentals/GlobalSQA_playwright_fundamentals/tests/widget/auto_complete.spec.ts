import { test, expect } from '@playwright/test';
import { AutoCompletePage } from '../../pages/auto-complete.page';

test.beforeEach(async ({ page }) => {
    await new AutoCompletePage(page).goto();
});

// Entering a matching prefix should offer one or more choices.
test('AC-01 Verify suggestions appear while typing', async ({ page }) => {
    const autoCompletePage = new AutoCompletePage(page);

    await autoCompletePage.search('a');

    await expect(autoCompletePage.suggestions).not.toHaveCount(0);
});

// Choosing the first match should place that suggestion in the input.
test('AC-02 Verify suggestion selection', async ({ page }) => {
    const autoCompletePage = new AutoCompletePage(page);

    await autoCompletePage.search('a');
    await autoCompletePage.selectFirstSuggestion();

    await expect(autoCompletePage.input).toHaveValue('anders');
});

// The selected suggestion should remain as the input's value.
test('AC-03 Verify selected value populated', async ({ page }) => {
    const autoCompletePage = new AutoCompletePage(page);

    await autoCompletePage.search('a');
    await autoCompletePage.selectFirstSuggestion();

    await expect(autoCompletePage.input).toHaveValue('anders');
});

// A query with no matching entries should leave the suggestion list empty.
test('AC-04 Verify no suggestions for invalid text', async ({ page }) => {
    const autoCompletePage = new AutoCompletePage(page);

    await autoCompletePage.search('xyzabc');

    await expect(autoCompletePage.suggestions).toHaveCount(0);
});
