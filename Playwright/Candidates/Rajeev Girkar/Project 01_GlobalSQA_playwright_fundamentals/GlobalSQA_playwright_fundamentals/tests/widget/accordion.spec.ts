import { test, expect } from '@playwright/test';
import { AccordionPage } from '../../pages/accordion.page';

test.beforeEach(async ({ page }) => {
    await new AccordionPage(page).goto();
});

// Opening a closed header should reveal its associated panel.
test('AT-01 Verify first accordion section expands on click', async ({ page }) => {
    const accordionPage = new AccordionPage(page);

    await accordionPage.toggleSection(0);

    await expect(accordionPage.contents.nth(0)).toBeVisible();
});

// Clicking the open header again should hide its panel.
test('AT-02 Verify expanded accordion collapses on second click', async ({ page }) => {
    const accordionPage = new AccordionPage(page);

    await accordionPage.toggleSection(0);
    await expect(accordionPage.contents.nth(0)).toBeVisible();

    await accordionPage.toggleSection(0);
    await expect(accordionPage.contents.nth(0)).not.toBeVisible();
});

// Selecting another header should close the previously open section.
test('AT-03 Verify only one accordion section remains open at a time', async ({ page }) => {
    const accordionPage = new AccordionPage(page);

    await accordionPage.toggleSection(0);
    await expect(accordionPage.contents.nth(0)).toBeVisible();

    await accordionPage.toggleSection(1);
    await expect(accordionPage.contents.nth(1)).toBeVisible();
    await expect(accordionPage.contents.nth(0)).not.toBeVisible();
});

// Check that the expanded panel contains the expected demo content.
test('AT-04 Verify accordion content is displayed correctly', async ({ page }) => {
    const accordionPage = new AccordionPage(page);

    await accordionPage.toggleSection(0);

    await expect(accordionPage.contents.nth(0)).toBeVisible();
    await expect(accordionPage.contents.nth(0)).toContainText('Mauris mauris ante');
});
