import {expect, test} from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByTitle('Forms').click();
  await page.getByTitle('Form Layouts').click();
      
});

test('checking locator code', async ({ page }) =>
{
    const basicForm = page.locator('nb-card').filter({hasText:"Basic form"})
    const emailField = basicForm.getByRole('textbox',{name:"Email"})
    await emailField.fill('test@test.com')
    //const emailValue = emailField.inputValue()
    //expect(emailValue).toEqual('test@test.com')        
    await basicForm.getByRole('textbox',{name:"Password"}).fill('Welcome@123')
    //await basicForm.getByRole('button',{name:"Submit"}).click()

    const buttonText = await basicForm.locator('button').textContent()
    expect(buttonText).toEqual('Submit')

})
