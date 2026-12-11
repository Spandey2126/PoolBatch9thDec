import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Accordion and Tabs', async ({ page }) => {

    await page.goto('https://globalsqa.com/demo-site/accordion-and-tabs/');
    await expect(page.getByRole('tab', { name: 'Simple Accordion' })).toBeVisible();

    // Simple Accordion

    // const simple = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    // await expect(simple.getByRole('tab', { name: 'Section 1' })).toHaveAttribute('aria-expanded', 'true');
    // await page.waitForTimeout(3000);

    // await simple.getByRole('tab', { name: 'Section 2' }).click();
    // await expect(simple.getByText('Sed non urna')).toBeVisible();
    // await page.waitForTimeout(3000);

    // await simple.getByRole('tab', { name: 'Section 3' }).click();
    // await expect(simple.getByText('Nam enim risus')).toBeVisible();
    // await expect(simple.getByText('List item one')).toBeVisible();
    // await page.waitForTimeout(3000);

    // await simple.getByRole('tab', { name: 'Section 4' }).click();
    // await expect(simple.getByText('Cras dictum')).toBeVisible();
    // await page.waitForTimeout(3000);

    // Re-Size Accordion

    await page.getByRole('tab', { name: 'Re-Size Accordion' }).click();
    await expect(page.getByText('Select a grid. Hold down the Ctrl key')).toBeVisible();

    const resize = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(resize.getByText('Resize the outer container')).toBeVisible();
    await page.waitForTimeout(3000);

    const handleLocator = resize.locator('.ui-resizable-se');
    await handleLocator.scrollIntoViewIfNeeded();
    await expect(handleLocator).toBeVisible();

    const box = await resize.locator('#accordion-resizer').boundingBox();
    const handle = await handleLocator.boundingBox();

    await page.mouse.move(handle!.x + 5, handle!.y + 5);
    await page.mouse.down();
    await page.mouse.move(handle!.x + 100, handle!.y + 40, { steps: 10 });
    await page.mouse.up();

    const newBox = await resize.locator('#accordion-resizer').boundingBox();
    expect(newBox!.width).toBeGreaterThan(box!.width);
    await page.waitForTimeout(3000);

    await resize.getByRole('tab', { name: 'Section 2' }).click();
    await expect(resize.getByRole('tab', { name: 'Section 2' })).toHaveAttribute('aria-expanded', 'true');
    await page.waitForTimeout(3000);

    // Toggle Icons

    await page.getByRole('tab', { name: 'Toggle Icons' }).click();
    await expect(page.getByText('Toggle button present at the end of last accordion')).toBeVisible();
    await page.waitForTimeout(3000);

    const toggle = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(toggle.getByRole('tab')).toHaveCount(4);
    await expect(toggle.locator('.ui-accordion-header-icon')).toHaveCount(4);

    await toggle.getByRole('button', { name: 'Toggle icons' }).click();
    await expect(toggle.locator('.ui-accordion-header-icon')).toHaveCount(0);
    await page.waitForTimeout(3000);

    await toggle.getByRole('button', { name: 'Toggle icons' }).click();
    await expect(toggle.locator('.ui-accordion-header-icon')).toHaveCount(4);
    await page.waitForTimeout(3000);
})