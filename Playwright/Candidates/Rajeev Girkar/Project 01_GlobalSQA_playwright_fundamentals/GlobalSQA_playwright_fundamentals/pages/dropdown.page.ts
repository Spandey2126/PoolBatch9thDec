import type { Locator, Page } from '@playwright/test';

/** Provides selection helpers for the country dropdown demo. */
export class DropdownPage {
    readonly dropdown: Locator;
    readonly options: Locator;

    constructor(private readonly page: Page) {
        this.dropdown = page.locator('select');
        this.options = this.dropdown.locator('option');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/select-dropdown-menu/');
    }

    async selectCountry(country: string): Promise<void> {
        await this.dropdown.selectOption(country);
    }
}
