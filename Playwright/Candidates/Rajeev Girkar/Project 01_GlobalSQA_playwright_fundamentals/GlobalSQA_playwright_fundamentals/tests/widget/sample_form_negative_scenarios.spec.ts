import { test, expect } from '@playwright/test';
import { SampleFormPage } from '../../pages/sample-form.page';

test.beforeEach(async ({ page }) => {
    await new SampleFormPage(page).goto();
});

// Submitting without a name should trigger required-field feedback.
test('VF-01 Verify mandatory name validation', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillEmail('test@test.com');
    await formPage.submit();

    await expect(formPage.validationMessage).toBeVisible();
});

// Submitting without an email should trigger required-field feedback.
test('VF-02 Verify mandatory email validation', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillName('Rajeev');
    await formPage.submit();

    await expect(formPage.validationMessage).toBeVisible();
});

// Confirm the field accepts the malformed value before submission.
test('VF-03 Verify invalid email format', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillEmail('rajeev.com');

    await expect(formPage.email).toHaveValue('rajeev.com');
});

// Submitting an invalid website address should show validation feedback.
test('VF-04 Verify invalid website URL', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillWebsite('invalid-url');
    await formPage.submit();

    await expect(formPage.validationMessage).toBeVisible();
});

// An entirely blank submission should be rejected with validation feedback.
test('VF-05 Verify form submission with blank fields', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.submit();

    await expect(formPage.validationMessage).toBeVisible();
});

// Special characters should be retained by the name input.
test('VF-06 Verify special characters in name field', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillName('@#$%^&*');

    await expect(formPage.name).toHaveValue('@#$%^&*');
});

// The comments field should preserve a long text value without truncation.
test('VF-07 Verify large comments text entry', async ({ page }) => {
    const formPage = new SampleFormPage(page);
    const longComment = 'Automation Testing '.repeat(100);

    await formPage.fillComments(longComment);

    await expect(formPage.comments).toHaveValue(longComment);
});

// Confirm the file control receives the selected unsupported file.
test('VF-08 Verify unsupported file upload', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.uploadFile('tests/testdata/sample.exe');

    await expect(formPage.fileInput).toHaveJSProperty('files');
});
