import {test, expect} from '@playwright/test' 
test('Drop Down test', async ({page}) => {
    // Test impl''ementation for drop down
await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/')
//await expect(page).toHaveTitle('Input form validations');
//await expect(page.getByRole('heading', { name: 'Input form validations' })).toBeVisible()


//await page.getByPlaceholder('Name', { exact: true }).fill('Prabir');


//await page.getByPlaceholder('Email' ).fill('Test@gmail.com');

//await page.getByPlaceholder('Password' ).fill('Test@123');
//await page.getByPlaceholder('Company' ).fill('Test');
//await page.getByPlaceholder('Website' ).fill('https://Test.com');
//await page.getByLael('Company*').fill('Test');
await page.locator('[name=country]').selectOption('IN');

//await page.getByPlaceholder('City').fill('Test');
//await page.getByPlaceholder('Address 1').fill('test');
//await page.getByPlaceholder('Address 2').fill('test');
//await page.getByPlaceholder('State').fill('Test');
//await page.getByPlaceholder('Zip Code').fill('123456');
 await page.waitForTimeout(5000);

});