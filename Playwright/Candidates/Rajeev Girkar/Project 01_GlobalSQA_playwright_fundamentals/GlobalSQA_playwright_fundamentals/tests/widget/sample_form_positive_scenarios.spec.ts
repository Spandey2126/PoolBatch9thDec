import { test, expect } from '@playwright/test';
import { SampleFormPage } from '../../pages/sample-form.page';

test.beforeEach(async ({ page }) => {
    await new SampleFormPage(page).goto();
});

// The form should be available before entering any data.
test('FM-01 Verify form loads successfully', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await expect(formPage.form).toBeVisible();
});

// A valid name should be retained in the corresponding field.
test('FM-02 Verify valid name entry', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillName('Rajeev Girkar');

    await expect(formPage.name).toHaveValue('Rajeev Girkar');
});

// A valid email address should be retained in the corresponding field.
test('FM-03 Verify valid email entry', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillEmail('rajeev@test.com');

    await expect(formPage.email).toHaveValue('rajeev@test.com');
});

// A well-formed URL should be accepted as the website field value.
test('FM-04 Verify website field accepts valid URL', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillWebsite('https://www.google.com');

    await expect(formPage.website).toHaveValue('https://www.google.com');
});

// Choosing an experience level should update the select control.
test('FM-05 Verify experience dropdown selection', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.selectExperience(2);

    await expect(formPage.experience).not.toHaveValue('');
});

// Selecting an expertise option should mark its checkbox as checked.
test('FM-06 Verify expertise checkbox selection', async ({ page }) => {
    const formPage = new SampleFormPage(page);
    await formPage.selectFirstCheckbox();

    await expect(formPage.checkboxes.first()).toBeChecked();
});

// Selecting an education option should mark its radio button as checked.
test('FM-07 Verify education radio button selection', async ({ page }) => {
    const formPage = new SampleFormPage(page);
    await formPage.selectFirstRadio();

    await expect(formPage.radios.first()).toBeChecked();
});

// The comments area should retain the entered text.
test('FM-08 Verify comments field entry', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillComments('This is a test comment.');

    await expect(formPage.comments).toHaveValue('This is a test comment.');
});

// Confirm the file input receives the chosen PDF.
test('FM-09 Verify file upload functionality', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.uploadFile('tests/testdata/sample.pdf');

    await expect(formPage.fileInput).toHaveJSProperty('files');
});

// Supplying required values should allow the form submission flow to complete.
test('FM-10 Verify successful form submission', async ({ page }) => {
    const formPage = new SampleFormPage(page);

    await formPage.fillRequiredFields('Rajeev Girkar', 'rajeev@test.com', 'Sample comments');
    await formPage.submit();

    await expect(page).toHaveURL(/samplepagetest|thank/i);
});
