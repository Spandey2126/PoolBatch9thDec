import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Autocomplete', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/autocomplete');
    await expect(page.getByRole('heading', { name: 'Autocomplete page for Automation Testing Practice' })).toBeVisible();

    // Type slowly, like a real user (fill() does not trigger the suggestions)

    const country = page.getByPlaceholder('Country name');
    await country.pressSequentially('india', { delay: 200 });
    await page.waitForTimeout(3000);

    // Pick a suggestion from the list

    await page.getByText('India', { exact: true }).click();
    await expect(country).toHaveValue('India');
    await page.waitForTimeout(3000);

    // Submit

    await page.getByRole('button', { name: 'Submit' }).click();
    await page.waitForTimeout(3000);
})