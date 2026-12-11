import { test, expect } from '@playwright/test';
import { SliderPage } from '../../pages/slider.page';

test.beforeEach(async ({ page }) => {
    await new SliderPage(page).goto();
});

// Moving to the normalized start of the track should set the lower bound.
test('SL-01 Verify slider can be moved to minimum value', async ({ page }) => {
    const sliderPage = new SliderPage(page);

    await sliderPage.moveTo(0);

    await expect(sliderPage.sliderValue).toHaveValue('$0 - $300');
});

// Moving to the normalized end of the track should set the upper bound.
test('SL-02 Verify slider can be moved to maximum value', async ({ page }) => {
    const sliderPage = new SliderPage(page);

    await sliderPage.moveTo(1);

    await expect(sliderPage.sliderValue).toHaveValue('$300 - $300');
});

// Any intermediate movement should update the displayed range.
test('SL-03 Verify slider displays updated value after movement', async ({ page }) => {
    const sliderPage = new SliderPage(page);
    const initialValue = await sliderPage.sliderValue.inputValue();

    await sliderPage.moveTo(0.5);

    await expect(sliderPage.sliderValue).not.toHaveValue(initialValue);
});

// A fractional position should also produce a value distinct from the initial range.
test('SL-04 Verify slider accepts intermediate values', async ({ page }) => {
    const sliderPage = new SliderPage(page);
    const initialValue = await sliderPage.sliderValue.inputValue();

    await sliderPage.moveTo(0.25);

    await expect(sliderPage.sliderValue).not.toHaveValue(initialValue);
});
