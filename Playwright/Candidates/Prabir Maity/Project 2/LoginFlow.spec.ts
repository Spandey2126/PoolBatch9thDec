import {test , expect } from '@playwright/test'
test('Login Flow', async ({page})=>{

    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await expect(page).toHaveTitle('Test Login | Practice Test Automation');
    await page.getByLabel('Username').fill('student');
    await page.getByLabel('Password').fill('Password123');
    await page.getByRole('button', {name: 'Submit'}).click();
  
    // Validate Loging 

    await expect(page).toHaveTitle('Logged In Successfully');
    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');

    // logout 

    await page.getByRole('link', {name: 'Log out'} ).click();
    await page.waitForTimeout(3000);
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')


    await page.waitForTimeout(5000);
})











