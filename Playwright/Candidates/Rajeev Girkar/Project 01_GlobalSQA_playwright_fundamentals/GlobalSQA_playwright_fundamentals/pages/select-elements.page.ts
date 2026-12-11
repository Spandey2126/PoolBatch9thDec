import type { Locator, Page } from '@playwright/test';

/** Encapsulates single- and multi-select interactions in the select-elements demo. */
export class SelectElementsPage {
    readonly singleSelect: Locator;
    readonly singleSelectOptions: Locator;
    readonly multipleSelect: Locator;

    constructor(private readonly page: Page) {
        this.singleSelect = page.locator('select').first();
        this.singleSelectOptions = this.singleSelect.locator('option');
        this.multipleSelect = page.locator('select[multiple]');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/demo-site/select-elements/');
    }

    async selectSingleOption(index: number): Promise<void> {
        await this.singleSelect.selectOption({ index });
    }

    async selectMultipleOptions(indices: number[]): Promise<void> {
        await this.multipleSelect.selectOption(indices.map(index => ({ index })));
    }

    async clearMultipleSelection(): Promise<void> {
        await this.multipleSelect.selectOption([]);
    }

    async getSingleOptionValue(index: number): Promise<string> {
        const value = await this.singleSelectOptions.nth(index).getAttribute('value');
        if (value === null) {
            throw new Error(`Select option at index ${index} has no value attribute.`);
        }
        return value;
    }

    async getSelectedLabels(): Promise<string[]> {
        return this.multipleSelect.evaluate(element =>
            Array.from((element as HTMLSelectElement).selectedOptions).map(option => option.text)
        );
    }

    async getSelectedCount(): Promise<number> {
        return this.multipleSelect.evaluate(element =>
            (element as HTMLSelectElement).selectedOptions.length
        );
    }
}
