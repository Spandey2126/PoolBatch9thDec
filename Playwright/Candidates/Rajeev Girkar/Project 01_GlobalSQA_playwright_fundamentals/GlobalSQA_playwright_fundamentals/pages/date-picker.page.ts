import type { Locator, Page } from '@playwright/test';

/** Provides navigation and date-selection helpers for the date-picker demo. */
export class DatePickerPage {
    readonly dateInput: Locator;
    readonly calendarWidget: Locator;
    readonly calendar: Locator;
    readonly today: Locator;
    readonly previousMonthButton: Locator;

    constructor(private readonly page: Page) {
        const frame = page.frameLocator('iframe.demo-frame[src*="default.html"]');
        this.dateInput = frame.locator('#datepicker');
        this.calendarWidget = frame.locator('.ui-datepicker');
        this.calendar = frame.locator('.ui-datepicker-calendar');
        this.today = frame.locator('.ui-datepicker-today');
        this.previousMonthButton = frame.locator('.ui-datepicker-prev');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/datepicker/');
    }

    async open(): Promise<void> {
        await this.dateInput.click();
    }

    async selectToday(): Promise<void> {
        await this.today.click();
    }

    async goToPreviousMonth(): Promise<void> {
        await this.previousMonthButton.click();
    }

    async selectDay(day: number): Promise<void> {
        await this.calendar.locator(`td >> text=${day}`).click();
    }
}
