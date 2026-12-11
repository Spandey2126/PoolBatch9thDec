import { test, expect } from '@playwright/test';
import { SpinnerPage } from '../../pages/spinner.page';

test.beforeEach(async ({ page }) => {
    await new SpinnerPage(page).goto();
});

// The increment control should raise the current value by one.
test('SP-01 Verify spinner increments value', async ({ page }) => {
    const spinnerPage = new SpinnerPage(page);

    await spinnerPage.setValue('5');
    await spinnerPage.increment();

    await expect(spinnerPage.input).toHaveValue('6');
});

// The decrement control should lower the current value by one.
test('SP-02 Verify spinner decrements value', async ({ page }) => {
    const spinnerPage = new SpinnerPage(page);

    await spinnerPage.setValue('5');
    await spinnerPage.decrement();

    await expect(spinnerPage.input).toHaveValue('4');
});

// Decrementing at the lower bound should not go below zero.
test('SP-03 Verify minimum value restriction', async ({ page }) => {
    const spinnerPage = new SpinnerPage(page);

    await spinnerPage.setValue('0');
    await spinnerPage.decrement();

    await expect(spinnerPage.input).toHaveValue('0');
});

// Incrementing at the upper bound should not exceed ten.
test('SP-04 Verify maximum value restriction', async ({ page }) => {
    const spinnerPage = new SpinnerPage(page);

    await spinnerPage.setValue('10');
    await spinnerPage.increment();

    await expect(spinnerPage.input).toHaveValue('10');
});
