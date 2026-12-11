import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

// 1. Like / Dislike buttons (cy.spy example)

test('Like button shows a confirmation message', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/spies-stubs-clocks');
    await expect(page.getByRole('heading', { name: 'Cypress spies, stubs and clocks page for Automation Testing Practice' })).toBeVisible();

    await expect(page.getByRole('button', { name: '+ Like' })).toBeVisible();
    await expect(page.getByRole('button', { name: '- Dislike' })).toBeVisible();

    // Click Like

    await page.getByRole('button', { name: '+ Like' }).click();

    // Both buttons disappear and a message appears

    await expect(page.getByRole('button', { name: '+ Like' })).toBeHidden();
    await expect(page.getByRole('button', { name: '- Dislike' })).toBeHidden();
    await expect(page.getByTestId('feedback-text')).toHaveText('Thank you for your feedback!');
    await expect(page.locator('#feedbackButtons')).toBeEmpty();
    await page.waitForTimeout(3000);
})

// 2. Find My Location (cy.stub example) - we fake the location

test('Find My Location with a fake location', async ({ page, context }) => {

    // Allow location and set a fake place (Paris, France)

    await context.grantPermissions(['geolocation']);
    await context.setGeolocation({ latitude: 48.8566, longitude: 2.3522 });

    await page.goto('https://practice.expandtesting.com/spies-stubs-clocks');

    await page.getByRole('button', { name: 'Find My Location' }).click();

    // Location details appear

    await page.locator('#geoInfo').scrollIntoViewIfNeeded();
    await expect(page.locator('#geoInfo')).toBeVisible();
    await expect(page.locator('#geoInfo')).not.toBeEmpty();
    console.log('Location info:', await page.locator('#geoInfo').innerText());
    await page.waitForTimeout(3000);
})

// 3. Discover This Method (cy.clock example) - we speed up the time

test('Discover This Method with a fast clock', async ({ page }) => {

    // Take control of the page clock BEFORE opening the page

    await page.clock.install();
    await page.goto('https://practice.expandtesting.com/spies-stubs-clocks');

    await page.getByRole('button', { name: 'Discover This Method' }).click();

    // The steps appear every 2 seconds, so jump 12 seconds forward at once

    await page.clock.runFor(12000);

    await expect(page.locator('#steps')).not.toBeEmpty();
    console.log('Steps:', await page.locator('#steps').innerText());
    await page.waitForTimeout(3000);
})