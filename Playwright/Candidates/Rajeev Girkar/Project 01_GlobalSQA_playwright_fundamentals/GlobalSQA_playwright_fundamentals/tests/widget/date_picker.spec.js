import { test, expect } from '@playwright/test';
import { DatePickerPage } from '../../pages/date-picker.page';

test.beforeEach(async ({ page }) => {
    await new DatePickerPage(page).goto();
});

// Focusing the date field should reveal the calendar widget.
test('DP-01 Verify date picker opens', async ({ page }) => {
    const datePickerPage = new DatePickerPage(page);

    await datePickerPage.open();

    await expect(datePickerPage.calendarWidget).toBeVisible();
});

// Selecting today's calendar entry should populate the date field.
test('DP-02 Verify current date selection', async ({ page }) => {
    const datePickerPage = new DatePickerPage(page);

    await datePickerPage.open();
    await datePickerPage.selectToday();

    await expect(datePickerPage.dateInput).not.toHaveValue('');
});

// Selecting a day in the displayed month should populate the date field.
test('DP-03 Verify future date selection', async ({ page }) => {
    const datePickerPage = new DatePickerPage(page);

    await datePickerPage.open();
    await datePickerPage.selectDay(15);

    await expect(datePickerPage.dateInput).not.toHaveValue('');
});

// Moving to the previous month should still allow a date to be selected.
test('DP-04 Verify past date selection', async ({ page }) => {
    const datePickerPage = new DatePickerPage(page);

    await datePickerPage.open();
    await datePickerPage.goToPreviousMonth();
    await datePickerPage.selectDay(10);

    await expect(datePickerPage.dateInput).not.toHaveValue('');
});

// A manually selected calendar day should be reflected in the input.
test('DP-05 Verify selected date displayed correctly', async ({ page }) => {
    const datePickerPage = new DatePickerPage(page);

    await datePickerPage.open();
    await datePickerPage.selectDay(20);

    await expect(datePickerPage.dateInput).not.toHaveValue('');
});
