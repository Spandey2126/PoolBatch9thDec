import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Locators Practice Page', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/locators');
    await expect(page.getByRole('heading', { name: 'Locators Test page for Automation Testing' })).toBeVisible();

    // 1. getByRole (button and link)

    await expect(page.getByRole('button', { name: 'Add Item' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');

    // 2. getByText

    await expect(page.getByText('Hot Deal: Buy 1 Get 1 Free')).toBeVisible();

    // 3. getByLabel

    await page.getByLabel('Choose a country').selectOption({ label: 'Brazil' });
    await expect(page.locator('#countrySelect option:checked')).toHaveText('Brazil');
    await page.waitForTimeout(3000);
    await page.getByLabel('Email for newsletter').fill('test@example.com');
    await expect(page.getByLabel('Email for newsletter')).toHaveValue('test@example.com');

    // 4. getByPlaceholder

    await page.getByPlaceholder('Search the site').fill('Playwright');
    await page.getByPlaceholder('Filter by tag').fill('automation');
    await page.waitForTimeout(3000);

    // 5. getByAltText (image)

    await expect(page.getByAltText('User avatar')).toBeVisible();

    // 6. getByTitle

    await expect(page.getByTitle('Refresh content')).toBeVisible();
    await expect(page.getByTitle('Settings panel')).toBeVisible();

    // 7. Legacy CSS (class uses a dot)

    await expect(page.locator('.legacy-css')).toHaveText('This is a legacy CSS target');

    // 8. List items (by text)

    await expect(page.getByText('Task 1: Review')).toBeVisible();
    await expect(page.getByText('Task 2: Implement')).toBeVisible();
    await expect(page.getByText('Task 3: Deploy')).toBeVisible();

    // 9. XPath (find Monitor, then the cell next to it)

    const monitorStatus = page.locator('//td[normalize-space()="Monitor"]/following-sibling::td[1]');
    await expect(monitorStatus).toHaveText('Out of stock');
    await page.waitForTimeout(3000);
})