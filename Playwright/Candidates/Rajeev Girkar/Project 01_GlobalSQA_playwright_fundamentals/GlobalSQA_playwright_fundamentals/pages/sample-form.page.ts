import type { Locator, Page } from '@playwright/test';

/** Provides form-field locators and actions for the sample form demo. */
export class SampleFormPage {
    readonly form: Locator;
    readonly name: Locator;
    readonly email: Locator;
    readonly website: Locator;
    readonly experience: Locator;
    readonly checkboxes: Locator;
    readonly radios: Locator;
    readonly comments: Locator;
    readonly fileInput: Locator;
    readonly submitButton: Locator;
    readonly validationMessage: Locator;

    constructor(private readonly page: Page) {
        this.form = page.locator('form.contact-form');
        this.name = this.form.locator('#g2599-name');
        this.email = this.form.locator('#g2599-email');
        this.website = this.form.locator('#g2599-website');
        this.experience = this.form.locator('#g2599-experienceinyears');
        this.checkboxes = this.form.locator('input[type="checkbox"]');
        this.radios = this.form.locator('input[type="radio"]');
        this.comments = this.form.locator('#contact-form-comment-g2599-comment');
        this.fileInput = page.locator('form.wpcf7-form input[type="file"]');
        this.submitButton = this.form.getByRole('button', { name: /submit/i });
        this.validationMessage = this.form.locator('.error, .validation-error');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://www.globalsqa.com/samplepagetest/');
    }

    async submit(): Promise<void> {
        await this.submitButton.click();
    }

    async fillName(value: string): Promise<void> {
        await this.name.fill(value);
    }

    async fillEmail(value: string): Promise<void> {
        await this.email.fill(value);
    }

    async fillWebsite(value: string): Promise<void> {
        await this.website.fill(value);
    }

    async selectExperience(index: number): Promise<void> {
        await this.experience.selectOption({ index });
    }

    async selectFirstCheckbox(): Promise<void> {
        await this.checkboxes.first().check();
    }

    async selectFirstRadio(): Promise<void> {
        await this.radios.first().check();
    }

    async fillComments(value: string): Promise<void> {
        await this.comments.fill(value);
    }

    async uploadFile(path: string): Promise<void> {
        await this.fileInput.setInputFiles(path);
    }

    async fillRequiredFields(name: string, email: string, comments: string): Promise<void> {
        await this.fillName(name);
        await this.fillEmail(email);
        await this.fillComments(comments);
    }
}
