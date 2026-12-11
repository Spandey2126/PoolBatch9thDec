import { test, expect } from '@playwright/test';
import { DropdownPage } from '../../pages/dropdown.page';

test.beforeEach(async ({ page }) => {
    await new DropdownPage(page).goto();
});

// Ensure the dropdown and at least one choice are available to the user.
test('DD-01 Verify dropdown values are displayed', async ({ page }) => {
    const dropdownPage = new DropdownPage(page);

    await expect(dropdownPage.dropdown).toBeVisible();
    await expect(dropdownPage.options.first()).toBeVisible();
});

// Selecting India should store its option value in the control.
test('DD-02 Verify single option selection', async ({ page }) => {
    const dropdownPage = new DropdownPage(page);

    await dropdownPage.selectCountry('India');

    await expect(dropdownPage.dropdown).toHaveValue('IND');
});

// The selected country should remain selected after the interaction.
test('DD-03 Verify selected option is retained', async ({ page }) => {
    const dropdownPage = new DropdownPage(page);

    await dropdownPage.selectCountry('India');

    await expect(dropdownPage.dropdown).toHaveValue('IND');
});

// Before interaction, the dropdown should have no country selected.
test('DD-04 Verify default dropdown value', async ({ page }) => {
    const dropdownPage = new DropdownPage(page);

    await expect(dropdownPage.dropdown).toHaveValue('');
});
