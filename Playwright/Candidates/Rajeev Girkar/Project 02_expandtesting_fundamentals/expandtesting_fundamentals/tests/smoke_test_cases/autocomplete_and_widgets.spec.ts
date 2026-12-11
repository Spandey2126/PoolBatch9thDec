import { test, expect } from '@playwright/test';
import { AutocompletePage, HorizontalSliderPage, TooltipsPage } from '../../pages/widgets.page';

test('EX19-A - Verify autocomplete suggestion selection', async ({ page }) => {

  // Open Autocomplete page
  const autocompletePage = new AutocompletePage(page);
  await autocompletePage.open();
  await autocompletePage.search('Uni');

  // Select suggestion
  await autocompletePage.chooseSuggestion();

  // Verify value populated
  await expect(autocompletePage.input).not.toHaveValue('');

});

test('EX19-B - Verify no-match autocomplete behavior', async ({ page }) => {

  // Open Autocomplete page
  const autocompletePage = new AutocompletePage(page);
  await autocompletePage.open();
  await autocompletePage.search('xyz123invalid');

  // Verify no suggestions displayed
  await expect(autocompletePage.suggestions).toHaveCount(0);

});

test('EX41-A - Verify slider value changes', async ({ page }) => {

  // Open Horizontal Slider page
  const sliderPage = new HorizontalSliderPage(page);
  await sliderPage.open();

  // Set slider value
  await sliderPage.setValue('3');

  // Verify value changed
  await expect(sliderPage.value)
    .toContainText('3');

});

test('EX41-B - Verify slider min/max values', async ({ page }) => {

  // Open Horizontal Slider page
  const sliderPage = new HorizontalSliderPage(page);
  await sliderPage.open();

  // Set minimum value
  await sliderPage.setValue('0');

  await expect(sliderPage.value)
    .toContainText('0');

  // Set maximum value
  await sliderPage.setValue('5');

  await expect(sliderPage.value)
    .toContainText('5');

});

test('EX47-A - Verify tooltip display', async ({ page }) => {

  // Open Tooltip page
  const tooltipsPage = new TooltipsPage(page);
  await tooltipsPage.open();

  // Hover element
  await tooltipsPage.showTooltip();

  // Verify tooltip appears
  await expect(tooltipsPage.tooltip)
    .toBeVisible();

});

test('EX47-B - Verify tooltip dismissal', async ({ page }) => {

  // Open Tooltip page
  const tooltipsPage = new TooltipsPage(page);
  await tooltipsPage.open();

  // Show tooltip
  await tooltipsPage.showTooltip();

  await expect(tooltipsPage.tooltip)
    .toBeVisible();

  // Move mouse away
  await tooltipsPage.moveAway();

  // Verify tooltip hidden
  await expect(tooltipsPage.tooltip)
    .toBeHidden();

});