import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Notification Message', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/notification-message-rendered');
    await expect(page.getByRole('heading', { name: 'Notification Message page for Automation Testing Practice' })).toBeVisible();

    const notification = page.getByRole('alert');

    // At the start there is no notification

    await expect(notification).toHaveCount(0);

    // Click "Click here" 3 times (the message is random each time)

    for (let i = 1; i <= 3; i++) {
        await page.getByRole('link', { name: 'Click here' }).click();

        await expect(notification).toBeVisible();
        await expect(notification).toContainText('Action');
        console.log(`Message ${i}:`, await notification.innerText());
        await page.waitForTimeout(3000);

        // Close the notification with the X button

        await page.getByRole('button', { name: 'Close' }).click();
        await expect(notification).toBeHidden();
    }
})