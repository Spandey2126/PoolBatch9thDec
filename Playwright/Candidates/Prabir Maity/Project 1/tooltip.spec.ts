import { test, expect } from '@playwright/test'

test.use({ channel: 'chrome' })

test('Tooltip Image Based', async ({ page }) => {

    
                 //1
                       
              
    // await page.goto('https://globalsqa.com/demo-site/tooltip/');
    // await expect(page.getByRole('tab', { name: 'Image Based' })).toBeVisible();
    // await expect(page.locator('.resp-tab-content-active').getByText('Verify image based tooltip by moving your cursor to Country.')).toBeVisible();

    // // Tooltip is inside an iframe

    // const frame = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    // await expect(frame.getByRole('heading', { name: "St. Stephen's Cathedral" })).toBeVisible();
    // await expect(frame.getByAltText("St. Stephen's Cathedral")).toBeVisible();
    // await page.waitForTimeout(3000);

    // // Hover Vienna, Austria

    // await frame.getByRole('link', { name: 'Vienna, Austria' }).hover();
    // await expect(frame.getByRole('tooltip')).toBeVisible();
    // await page.waitForTimeout(3000);

    // // Move mouse away, tooltip is gone

    // await page.mouse.move(0, 0);
    // await expect(frame.getByRole('tooltip')).toBeHidden();
    // await page.waitForTimeout(3000);

    // // Hover London, England

    // await expect(frame.getByRole('heading', { name: 'Tower Bridge' })).toBeVisible();
    // await expect(frame.getByAltText('Tower Bridge')).toBeVisible();

    // await frame.getByRole('link', { name: 'London, England' }).hover();
    // await expect(frame.getByRole('tooltip')).toBeVisible();
    // await page.waitForTimeout(3000);

    // // Move mouse away, tooltip is gone

    // await page.mouse.move(0, 0);
    // await expect(frame.getByRole('tooltip')).toBeHidden();
    // await page.waitForTimeout(3000);



     // 2 

     

      test.setTimeout(90000);

    // await page.goto('https://globalsqa.com/demo-site/tooltip/');
    // await page.getByRole('tab', { name: 'Video Based' }).click();
    // await expect(page.locator('.resp-tab-content-active').getByText('Verify tooltip on video buttons.')).toBeVisible();

    // // Video buttons are inside an iframe

    // const frame = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    // await expect(frame.getByText('Here Be Video (HTML5?)')).toBeVisible();
    // await page.waitForTimeout(3000);

    // // Like

    // await frame.locator('button[data-icon="ui-icon-circle-arrow-n"]').hover();
    // await expect(frame.getByRole('tooltip')).toHaveText('I like this');
    // await frame.locator('button[data-icon="ui-icon-circle-arrow-n"]').click();
    // await page.waitForTimeout(3000);

    // // Dislike

    // await frame.locator('button[data-icon="ui-icon-circle-arrow-s"]').hover();
    // await expect(frame.getByRole('tooltip')).toHaveText('I dislike this');
    // await frame.locator('button[data-icon="ui-icon-circle-arrow-s"]').click();
    // await page.waitForTimeout(3000);

    // // Add to Watch Later

    // await frame.locator('button[data-icon="ui-icon-circle-plus"]').hover();
    // await expect(frame.getByRole('tooltip')).toHaveText('Add to Watch Later');
    // await frame.locator('button[data-icon="ui-icon-circle-plus"]').click();
    // await page.waitForTimeout(3000);

    // // Share

    // await frame.getByRole('button', { name: 'Share' }).hover();
    // await expect(frame.getByRole('tooltip')).toHaveText('Share this video');
    // await frame.getByRole('button', { name: 'Share' }).click();
    // await page.waitForTimeout(3000);

    // // Flag as inappropriate

    // await frame.locator('button[data-icon="ui-icon-alert"]').hover();
    // await expect(frame.getByRole('tooltip')).toHaveText('Flag as inappropriate');
    // await frame.locator('button[data-icon="ui-icon-alert"]').click();
    // await page.waitForTimeout(3000);

    // // Add to favorites or playlist, click opens a menu

    // await frame.locator('button[data-icon="ui-icon-triangle-1-s"]').hover();
    // await expect(frame.getByRole('tooltip')).toHaveText('Add to favorites or playlist');
    // await frame.locator('button[data-icon="ui-icon-triangle-1-s"]').click();
    // await expect(frame.getByRole('menu')).toBeVisible();
    // await page.waitForTimeout(3000);


              // 3

    await page.goto('https://globalsqa.com/demo-site/tooltip/');
    await page.getByRole('tab', { name: 'Forms Based' }).click();
    await expect(page.locator('.resp-tab-content-active').getByText('Verify tooltip text by moving cursor to the text box')).toBeVisible();

    // Form is inside an iframe

    const frame = page.frameLocator('.resp-tab-content-active iframe.demo-frame');
    await expect(frame.getByText('Firstname')).toBeVisible();
    await expect(frame.getByText('Lastname')).toBeVisible();
    await expect(frame.getByText('Address')).toBeVisible();
    await page.waitForTimeout(3000);

    // Firstname

    await frame.getByLabel('Firstname').hover();
    await expect(frame.getByRole('tooltip', { name: 'Please provide your firstname.' })).toBeVisible();
    await frame.getByLabel('Firstname').fill('Prabir');
    await expect(frame.getByLabel('Firstname')).toHaveValue('Prabir');
    await page.waitForTimeout(3000);

    // Lastname

    await frame.getByLabel('Lastname').hover();
    await expect(frame.getByRole('tooltip', { name: 'Please provide also your lastname.' })).toBeVisible();
    await frame.getByLabel('Lastname').fill('Maity');
    await expect(frame.getByLabel('Lastname')).toHaveValue('Maity');
    await page.waitForTimeout(3000);

    // Address

    await frame.getByLabel('Address').hover();
    await expect(frame.locator('.ui-tooltip').last()).toBeVisible();
    await frame.getByLabel('Address').fill('Kolkata');
    await expect(frame.getByLabel('Address')).toHaveValue('Kolkata');
    await page.waitForTimeout(3000);

    // Show help button

    await frame.getByRole('button', { name: 'Show help' }).click();
    await expect(frame.getByRole('tooltip', { name: 'Please provide your firstname.' })).toBeVisible();
    await page.waitForTimeout(3000);

})