import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Sliders Color Picker', async ({ page }) => {
//    
//     await page.goto('https://globalsqa.com/demo-site/sliders/');
//     await expect(page.getByRole('tab', { name: 'Color Picker' })).toBeVisible();

//     // Color Picker

//     const frame = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
//     await expect(frame.getByText('Simple Colorpicker')).toBeVisible();

//     // All sliders to minimum, left 0% and width 0%

//     await frame.locator('#red .ui-slider-handle').press('Home');
//     await frame.locator('#green .ui-slider-handle').press('Home');
//     await frame.locator('#blue .ui-slider-handle').press('Home');
//     await expect(frame.locator('#red .ui-slider-handle')).toHaveAttribute('style', /left: 0%/);
//     await expect(frame.locator('#red .ui-slider-range')).toHaveAttribute('style', /width: 0%/);
//     await expect(frame.locator('#swatch')).toHaveCSS('background-color', 'rgb(0, 0, 0)');
//     await page.waitForTimeout(3000);

//     // Red 20%

//     await frame.locator('#red .ui-slider-handle').press('PageUp');
//     await expect(frame.locator('#red .ui-slider-handle')).toHaveAttribute('style', /left: 20%/);
//     await expect(frame.locator('#red .ui-slider-range')).toHaveAttribute('style', /width: 20%/);
//     await expect(frame.locator('#swatch')).toHaveCSS('background-color', 'rgb(51, 0, 0)');
//     await page.waitForTimeout(3000);

//     // Red 40%

//     await frame.locator('#red .ui-slider-handle').press('PageUp');
//     await expect(frame.locator('#red .ui-slider-handle')).toHaveAttribute('style', /left: 40%/);
//     await expect(frame.locator('#red .ui-slider-range')).toHaveAttribute('style', /width: 40%/);
//     await expect(frame.locator('#swatch')).toHaveCSS('background-color', 'rgb(102, 0, 0)');
//     await page.waitForTimeout(3000);

//     // Green 100%

//     await frame.locator('#green .ui-slider-handle').press('End');
//     await expect(frame.locator('#green .ui-slider-handle')).toHaveAttribute('style', /left: 100%/);
//     await expect(frame.locator('#green .ui-slider-range')).toHaveAttribute('style', /width: 100%/);
//     await expect(frame.locator('#swatch')).toHaveCSS('background-color', 'rgb(102, 255, 0)');
//     await page.waitForTimeout(3000);

//     // Blue 100%

//     await frame.locator('#blue .ui-slider-handle').press('End');
//     await expect(frame.locator('#blue .ui-slider-handle')).toHaveAttribute('style', /left: 100%/);
//     await expect(frame.locator('#blue .ui-slider-range')).toHaveAttribute('style', /width: 100%/);
//     await expect(frame.locator('#swatch')).toHaveCSS('background-color', 'rgb(102, 255, 255)');
//     await page.waitForTimeout(3000);
    
    
               //Range 

    // await page.goto('https://globalsqa.com/demo-site/sliders/');
    // await page.getByRole('tab', { name: 'Range' }).click();
    // await expect(page.locator('.resp-tab-content-active').getByText('Draw a box with your cursor')).toBeVisible();

    // // Range is inside an iframe

    // const frame = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    // const first = frame.locator('#slider-range .ui-slider-handle').first();
    // const last = frame.locator('#slider-range .ui-slider-handle').last();
    // await expect(frame.getByText('Price range:')).toBeVisible();

    // // Default values, left 15% and 60%

    // await expect(frame.locator('#amount')).toHaveValue('$75 - $300');
    // await expect(first).toHaveAttribute('style', /left: 15%/);
    // await expect(last).toHaveAttribute('style', /left: 60%/);
    // await page.waitForTimeout(3000);

    // // First handle to minimum, last handle to maximum

    // await first.press('Home');
    // await last.press('End');
    // await expect(frame.locator('#amount')).toHaveValue('$0 - $500');
    // await expect(first).toHaveAttribute('style', /left: 0%/);
    // await expect(last).toHaveAttribute('style', /left: 100%/);
    // await expect(frame.locator('#slider-range .ui-slider-range')).toHaveAttribute('style', /width: 100%/);
    // await page.waitForTimeout(3000);

    // // First handle up 20%

    // await first.press('PageUp');
    // await expect(frame.locator('#amount')).toHaveValue('$100 - $500');
    // await expect(first).toHaveAttribute('style', /left: 20%/);
    // await expect(frame.locator('#slider-range .ui-slider-range')).toHaveAttribute('style', /width: 80%/);
    // await page.waitForTimeout(3000);

    // // Last handle down 20%

    // await last.press('PageDown');
    // await expect(frame.locator('#amount')).toHaveValue('$100 - $400');
    // await expect(last).toHaveAttribute('style', /left: 80%/);
    // await expect(frame.locator('#slider-range .ui-slider-range')).toHaveAttribute('style', /width: 60%/);
    // await page.waitForTimeout(3000);

    // // First handle up again

    // await first.press('PageUp');
    // await expect(frame.locator('#amount')).toHaveValue('$200 - $400');
    // await expect(first).toHaveAttribute('style', /left: 40%/);
    // await expect(frame.locator('#slider-range .ui-slider-range')).toHaveAttribute('style', /width: 40%/);
    // await page.waitForTimeout(3000);

         //Steps 


    await page.goto('https://globalsqa.com/demo-site/sliders/');
    await page.getByRole('tab', { name: 'Steps' }).click();
    await expect(page.locator('.resp-tab-content-active').getByText('Draw a box with your cursor')).toBeVisible();

    // Steps is inside an iframe

    const frame = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    const handle = frame.locator('#slider .ui-slider-handle');
    await expect(frame.getByText('Donation amount ($50 increments):')).toBeVisible();

    // Default value, left 20%

    await expect(frame.locator('#amount')).toHaveValue('$100');
    await expect(handle).toHaveAttribute('style', /left: 20%/);
    await page.waitForTimeout(3000);

    // One step up, +$50

    await handle.press('ArrowRight');
    await expect(frame.locator('#amount')).toHaveValue('$150');
    await expect(handle).toHaveAttribute('style', /left: 30%/);
    await page.waitForTimeout(3000);

    // Another step up

    await handle.press('ArrowRight');
    await expect(frame.locator('#amount')).toHaveValue('$200');
    await expect(handle).toHaveAttribute('style', /left: 40%/);
    await page.waitForTimeout(3000);

    // Maximum

    await handle.press('End');
    await expect(frame.locator('#amount')).toHaveValue('$500');
    await expect(handle).toHaveAttribute('style', /left: 100%/);
    await page.waitForTimeout(3000);

    // Minimum

    await handle.press('Home');
    await expect(frame.locator('#amount')).toHaveValue('$0');
    await expect(handle).toHaveAttribute('style', /left: 0%/);
    await page.waitForTimeout(3000);

    // One step up from minimum

    await handle.press('ArrowRight');
    await expect(frame.locator('#amount')).toHaveValue('$50');
    await expect(handle).toHaveAttribute('style', /left: 10%/);
    await page.waitForTimeout(3000);


})