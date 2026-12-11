import { test, expect } from '@playwright/test';
import { SelectElementsPage } from '../../pages/select-elements.page';

test.beforeEach(async ({ page }) => {
    await new SelectElementsPage(page).goto();
});

// The single-select control and its options should be visible.
test('SE-01 Verify select element contains expected options', async ({ page }) => {
    const selectPage = new SelectElementsPage(page);

    await expect(selectPage.singleSelect).toBeVisible();
    await expect(selectPage.singleSelectOptions.first()).toBeVisible();
});

// Selecting an option should update the control to that option's value.
test('SE-02 Verify single selection', async ({ page }) => {
    const selectPage = new SelectElementsPage(page);
    const selectedOptionValue = await selectPage.getSingleOptionValue(1);

    await selectPage.selectSingleOption(1);

    await expect(selectPage.singleSelect).toHaveValue(selectedOptionValue);
});

// The multi-select control should retain more than one selected label.
test('SE-03 Verify multiple selection', async ({ page }) => {
    const selectPage = new SelectElementsPage(page);

    await selectPage.selectMultipleOptions([1, 2]);

    const selectedOptions = await selectPage.getSelectedLabels();
    expect(selectedOptions.length).toBeGreaterThan(1);
});

// Clearing the multi-select should leave no selected options.
test('SE-04 Verify deselection of options', async ({ page }) => {
    const selectPage = new SelectElementsPage(page);

    await selectPage.selectMultipleOptions([1, 2]);
    await selectPage.clearMultipleSelection();

    expect(await selectPage.getSelectedCount()).toBe(0);
});
