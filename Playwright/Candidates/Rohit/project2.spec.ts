import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/') ;   
 if (page.url().includes('google_vignette')) {
    await page.goBack();
}

})

test('Web inputs', async ({ page }) =>
{
await page.getByRole('link',{name: 'Try it out'}).nth(0).click();
 await page.getByRole('spinbutton',{name: 'Input: Number'}).fill('1');
 await page.locator('#input-text').fill('Rohit');
  await page.locator('#input-password').fill('Password');
  await page.locator('#input-date').click();
  let date = new Date() 
  const today = date.getDate();
 await page.locator(`text="${today}"`).click();
 await page.locator('#btn-display-inputs').click();
});
test('Test Login Page', async ({ page }) =>
{
await page.getByRole('link',{name: 'Try it out'}).nth(1).click();
await page.locator('#username').fill('practice');
await page.locator('#password').fill('SuperSecretPassword!');
await page.locator('#submit-login').click();
await expect(page.locator('#flash')).toHaveText('You logged into a secure area!');

});

test('Test Register Page', async ({ page }) =>
{
await page.getByRole('link',{name: 'Try it out'}).nth(2).click();
await page.locator('#username').fill('Rohit');
await page.locator('#password').fill('abcde');
await page.locator('#confirmPassword').fill('abcde');
await page.getByRole('button',{name:'Register'}).click();
});

test('Dynamic Pagination Table', async ({ page }) =>
{
    await page.getByRole('link',{name: 'Try it out'}).nth(6).click();
    await expect(page.locator('.pagination')).toBeVisible();
});

test('Locators Page', async ({ page }) =>
{
    await page.getByRole('link',{name: 'Try it out'}).nth(8).click();
await page.getByRole('button',{name:'Add Item'}).click();
await page.getByText('Software Testing Tools').click();
await page.getByLabel('Choose a country').click();
await page.getByLabel('Choose a country').click();
await page.getByPlaceholder('Search the site').click();
await page.getByAltText('User avatar').click();
await page.getByTitle('Settings panel').click();
await page.locator('//ul[contains(@class,\'list-group legacy-list\')]/li[1]').click();
});

test('Radio Buttons', async ({ page }) =>
{
 const src= page.locator('#column-a');
 const dest= page.locator('#column-b');
 src.dragTo(dest);
});

test('Form Validation', async ({ page }) =>
{
    await page.getByRole('link',{name: 'Try it out'}).nth(9).click();
    await page.locator('#validationCustom01').click();
    await page.locator('#validationCustom05').click();
    let date= new Date();
    const today=date.getDate();
    await page.locator(`text="${today}"`).click();
    await page.locator('#validationCustom04').selectOption('cash on delivery ');
    await page.getByRole('button',{name: 'Register'}).click();
});


test('file  upload', async ({page})=>
{
  await page.getByRole('link',{name: 'Try it out'}).nth(13).click();
  await page.locator('#fileInput').setInputFiles('test-data\How to register for Microsoft Certification 2 1.pdf');
  await page.locator('#fileSubmit').click();
});
test('file Download', async ({page})=>
{
     
  await page.getByRole('link',{name: 'Try it out'}).nth(14).click();
  const downloadPromise = page.waitForEvent('download');
 await page.getByRole('link',{name: '1793627053034_abc.txt'}).click();
   const download = await downloadPromise;
// Wait for the download process to complete and save the downloaded file somewhere.
await download.saveAs('test-data' + download.suggestedFilename());
});

