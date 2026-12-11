import { test, expect, Page, Locator } from '@playwright/test'

test.use({ channel: 'chrome' })

// Press on the element, move the mouse by dx, dy, release
async function drag(page: Page, element: Locator, dx: number, dy: number) {
    const box = await element.boundingBox();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.mouse.down();
    await page.mouse.move(box!.x + box!.width / 2 + dx, box!.y + box!.height / 2 + dy, { steps: 10 });
    await page.mouse.up();
}

test('Draggable Boxes', async ({ page }) => {

    test.setTimeout(90000);

    await page.goto('https://globalsqa.com/demo-site/draggableboxes/');
    await expect(page.getByRole('tab', { name: 'Simple Drag' })).toBeVisible();

    // Simple Drag

    const simple = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(simple.getByText('Drag me around')).toBeVisible();
    const before = await simple.locator('#draggable').boundingBox();
    await page.waitForTimeout(3000);

    await drag(page, simple.locator('#draggable'), 150, 100);
    const after = await simple.locator('#draggable').boundingBox();
    expect(after!.x).toBeGreaterThan(before!.x + 100);
    expect(after!.y).toBeGreaterThan(before!.y + 50);
    await page.waitForTimeout(3000);

    // Check Events

    await page.getByRole('tab', { name: 'Check Events' }).click();

    const events = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(events.getByText('Drag me to trigger the chain of events.')).toBeVisible();
    await expect(events.getByText('"start" invoked 0x')).toBeVisible();
    await expect(events.getByText('"drag" invoked 0x')).toBeVisible();
    await expect(events.getByText('"stop" invoked 0x')).toBeVisible();
    await page.waitForTimeout(3000);

    await drag(page, events.locator('#draggable'), 100, 50);
    await expect(events.getByText('"start" invoked 1x')).toBeVisible();
    await expect(events.getByText('"stop" invoked 1x')).toBeVisible();
    await expect(events.getByText('"drag" invoked 0x')).toBeHidden();
    await page.waitForTimeout(3000);

    // Handle

    await page.getByRole('tab', { name: 'Handle' }).click();

    const handle = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(handle.getByText('I can be dragged only by this handle')).toBeVisible();
    await expect(handle.getByText("…but you can't drag me by this handle.")).toBeVisible();
    const box1 = await handle.locator('#draggable').boundingBox();
    const box2 = await handle.locator('#draggable2').boundingBox();
    await page.waitForTimeout(3000);

    // First box moves when dragged by its handle text

    await drag(page, handle.getByText('I can be dragged only by this handle'), 150, 80);
    const moved1 = await handle.locator('#draggable').boundingBox();
    expect(moved1!.x).toBeGreaterThan(box1!.x + 100);
    await page.waitForTimeout(3000);

    // Second box does not move when dragged by its cancel text

    await drag(page, handle.getByText("…but you can't drag me by this handle."), 150, 80);
    const moved2 = await handle.locator('#draggable2').boundingBox();
    expect(moved2!.x).toBeCloseTo(box2!.x, 0);
    expect(moved2!.y).toBeCloseTo(box2!.y, 0);
    await page.waitForTimeout(3000);

    // Constraints

    await page.getByRole('tab', { name: 'Constraints' }).click();

    const constraint = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(constraint.getByText('Constrain movement along an axis:')).toBeVisible();
    const vertical = await constraint.locator('#draggable').boundingBox();
    const horizontal = await constraint.locator('#draggable2').boundingBox();
    await page.waitForTimeout(3000);

    // Vertical only, x stays the same

    await drag(page, constraint.locator('#draggable'), 100, 60);
    const v = await constraint.locator('#draggable').boundingBox();
    expect(v!.x).toBeCloseTo(vertical!.x, 0);
    expect(v!.y).toBeGreaterThan(vertical!.y + 30);
    await page.waitForTimeout(3000);

    // Horizontal only, y stays the same

    await drag(page, constraint.locator('#draggable2'), 100, 60);
    const h = await constraint.locator('#draggable2').boundingBox();
    expect(h!.y).toBeCloseTo(horizontal!.y, 0);
    expect(h!.x).toBeGreaterThan(horizontal!.x + 50);
    await page.waitForTimeout(3000);

    // Contained in the box, cannot leave the wrapper

    await drag(page, constraint.locator('#draggable3'), 600, 400);
    const wrapper = await constraint.locator('#containment-wrapper').boundingBox();
    const inside = await constraint.locator('#draggable3').boundingBox();
    expect(inside!.x + inside!.width).toBeLessThanOrEqual(wrapper!.x + wrapper!.width + 1);
    expect(inside!.y + inside!.height).toBeLessThanOrEqual(wrapper!.y + wrapper!.height + 1);
    await page.waitForTimeout(3000);
})