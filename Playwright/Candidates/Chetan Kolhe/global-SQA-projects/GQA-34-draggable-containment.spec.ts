import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Drag And Drop containment', async ({ page }) => {

    test.setTimeout(90000);

    await page.goto('https://globalsqa.com/demo-site/draganddrop/');
    await expect(page.getByRole('tab', { name: 'Photo Manager' })).toBeVisible();

    // Photo Manager

    const photo = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(photo.locator('#gallery li')).toHaveCount(4);
    await expect(photo.locator('#trash li')).toHaveCount(0);
    await page.waitForTimeout(3000);

    // Drag first photo to trash

    await photo.locator('#gallery li').first().dragTo(photo.locator('#trash'));
    await expect(photo.locator('#gallery li')).toHaveCount(3);
    await expect(photo.locator('#trash li')).toHaveCount(1);
    await page.waitForTimeout(3000);

    // Delete second photo with the trash icon

    await photo.locator('#gallery li').first().getByRole('link', { name: 'Delete image' }).click();
    await expect(photo.locator('#gallery li')).toHaveCount(2);
    await expect(photo.locator('#trash li')).toHaveCount(2);
    await page.waitForTimeout(3000);

    // Accepted Elements

    await page.getByRole('tab', { name: 'Accepted Elements' }).click();

    const accepted = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(accepted.getByText("I'm draggable but can't be dropped")).toBeVisible();
    await page.waitForTimeout(3000);

    // Accepted element, dropped

    await accepted.locator('#draggable').dragTo(accepted.locator('#droppable'));
    await expect(accepted.locator('#droppable')).toContainText('Dropped!');
    await page.waitForTimeout(3000);

    // Not accepted element, nothing happens

    await accepted.locator('#draggable-nonvalid').dragTo(accepted.locator('#droppable'), { force: true });
    await page.waitForTimeout(3000);

    // Propagation

    await page.getByRole('tab', { name: 'Propagation' }).click();

    const propagation = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(propagation.getByText('Drag me to my target')).toBeVisible();
    await page.waitForTimeout(3000);

    // Inner droppable (not greedy), outer also gets the drop

    await propagation.locator('#draggable').dragTo(propagation.locator('#droppable-inner'));
    await expect(propagation.locator('#droppable-inner')).toContainText('Dropped!');
    await expect(propagation.locator('#droppable')).toContainText('Dropped!');
    await page.waitForTimeout(3000);
})