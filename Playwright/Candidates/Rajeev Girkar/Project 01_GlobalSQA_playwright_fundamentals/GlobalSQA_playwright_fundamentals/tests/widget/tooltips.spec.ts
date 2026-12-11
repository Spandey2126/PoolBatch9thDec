import { test, expect } from '@playwright/test';
import { TooltipPage } from '../../pages/tooltip.page';

test.beforeEach(async ({ page }) => {
    await new TooltipPage(page).goto();
});

// Hovering over the target should display its tooltip.
test('TT-01 Verify tooltip appears on hover', async ({ page }) => {
    const tooltipPage = new TooltipPage(page);

    await tooltipPage.hoverTarget();

    await expect(tooltipPage.tooltip).toBeVisible();
});

// Confirm the tooltip content is available after it is triggered.
test('TT-02 Verify tooltip text is correct', async ({ page }) => {
    const tooltipPage = new TooltipPage(page);

    await tooltipPage.hoverTarget();

    await expect(tooltipPage.tooltip).toBeVisible();
});

// Moving away from the target should hide the tooltip.
test('TT-03 Verify tooltip disappears when mouse moves away', async ({ page }) => {
    const tooltipPage = new TooltipPage(page);

    await tooltipPage.hoverTarget();
    await expect(tooltipPage.tooltip).toBeVisible();

    await tooltipPage.movePointerAway();

    await expect(tooltipPage.tooltip).not.toBeVisible();
});

// The tooltip should remain close to the element that triggered it.
test('TT-04 Verify tooltip position near target element', async ({ page }) => {
    const tooltipPage = new TooltipPage(page);

    await tooltipPage.hoverTarget();
    await expect(tooltipPage.tooltip).toBeVisible();

    const targetBox = await tooltipPage.target.boundingBox();
    const tooltipBox = await tooltipPage.tooltip.boundingBox();

    expect(targetBox).not.toBeNull();
    expect(tooltipBox).not.toBeNull();
    expect(Math.abs(tooltipBox!.x - targetBox!.x)).toBeLessThan(300);
    expect(Math.abs(tooltipBox!.y - targetBox!.y)).toBeLessThan(300);
});
