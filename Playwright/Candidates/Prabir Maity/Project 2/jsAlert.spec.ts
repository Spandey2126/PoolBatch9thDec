import { test, expect } from '@playwright/test'

test('Test name', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/')

 await page.waitForTimeout(3000);

     
  // steps here
         page.on('dialog', async dialog => {
           // only alert click
            console.log(await dialog.message()); // get the alert message in terminal 
            await dialog.accept('PlaywrightTS');

           //await dialog.dismiss();
         })
            // only alert click 
   //await page.locator('//*[@id="__next"]/div/main/section[2]/div/div/div/div[1]/p/button').click();

   // alert with ok and cancel click
   //await page.locator('//*[@id="__next"]/div/main/section[2]/div/div/div/div[2]/div/p[1]/button').click();

   await page.locator('//*[@id="__next"]/div/main/section[2]/div/div/div/div[3]/p[1]/button').click();
   await page.waitForTimeout(5000);


})
