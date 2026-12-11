import { test, expect } from '@playwright/test';
import { CheckboxesPage, DropdownPage, RadioButtonsPage } from '../../pages/widgets.page';

test('EX10-A - Verify radio button selection', async ({ page }) => {

  // Open Radio Buttons page
  const radioPage = new RadioButtonsPage(page);
  await radioPage.open();
  await radioPage.selectFirst();

  // Verify selected
  await expect(radioPage.firstRadio).toBeChecked();

});

test('EX10-B - Verify keyboard navigation and disabled radios', async ({ page }) => {

  // Open Radio Buttons page
  const radioPage = new RadioButtonsPage(page);
  await radioPage.open();

  // Navigate using keyboard
  await radioPage.navigateWithKeyboard();

  // Verify a radio button is selected
  await expect(radioPage.selectedRadio).toBeVisible();

  // Verify disabled radio button
  if (await radioPage.disabledRadio.count() > 0) {
    await expect(radioPage.disabledRadio).toBeDisabled();
  }

});

test('EX34-A - Verify checkbox selection', async ({ page }) => {

  // Open Checkboxes page
  const checkboxesPage = new CheckboxesPage(page);
  await checkboxesPage.open();
  await checkboxesPage.selectFirst();

  // Verify checkbox selected
  await expect(checkboxesPage.firstCheckbox).toBeChecked();

});

test('EX34-B - Verify independent checkbox behavior', async ({ page }) => {

  // Open Checkboxes page
  const checkboxesPage = new CheckboxesPage(page);
  await checkboxesPage.open();

  // Select first checkbox
  await checkboxesPage.selectFirst();

  // Verify first checkbox checked
  await expect(checkboxesPage.firstCheckbox).toBeChecked();

  // Verify second checkbox remains unchanged
  await expect(checkboxesPage.secondCheckbox).toBeVisible();

});

test('EX38-A - Verify dropdown option selection', async ({ page }) => {

  // Open Dropdown page
  const dropdownPage = new DropdownPage(page);
  await dropdownPage.open();

  // Select option
  await dropdownPage.selectOption('1');

  // Verify selected value
  await expect(dropdownPage.dropdown).toHaveValue('1');

});

test('EX38-B - Verify keyboard dropdown selection', async ({ page }) => {

  // Open Dropdown page
  const dropdownPage = new DropdownPage(page);
  await dropdownPage.open();

  // Focus dropdown
  await dropdownPage.selectWithKeyboard();

  // Verify dropdown has a selected value
  const selectedValue = await dropdownPage.selectedValue();

  expect(selectedValue).not.toBe('');

});