import { test, expect } from '@playwright/test'

const url = 'https://www.globalsqa.com/angularJs-protractor/Multiform/#/form/profile'

test('Multiform all 3 steps', async ({ page }) => {
  await page.goto(url)
  await page.waitForTimeout(500)

  // ===== STEP 1: Profile =====
  await page.locator('input[name="name"]').fill('Prabir')
  await page.waitForTimeout(500)

  await page.locator('input[name="email"]').fill('test@test.com')
  await page.waitForTimeout(500)

  await page.getByRole('link', { name: 'Next Section' }).click()
  await expect(page).toHaveURL(/form\/interests/)
  await page.waitForTimeout(500)

  // ===== STEP 2: Interests =====
  await page.getByLabel('I like PS4').check()
  await expect(page.getByLabel('I like PS4')).toBeChecked()
  await page.waitForTimeout(500)

  await page.getByRole('link', { name: 'Next Section' }).click()
  await expect(page).toHaveURL(/form\/payment/)
  await page.waitForTimeout(500)

  // ===== STEP 3: Payment =====
  await expect(page.getByRole('heading', { name: 'Thanks For Your Money!' })).toBeVisible()
  await page.waitForTimeout(500)

  // The page prints the saved data at the bottom
  await expect(page.locator('pre.ng-binding')).toContainText('"name":"Prabir"')
  await expect(page.locator('pre.ng-binding')).toContainText('"email":"test@test.com"')
  await expect(page.locator('pre.ng-binding')).toContainText('"type":"ps"')
  await page.waitForTimeout(500)

  // Submit may show an alert, so accept it
  page.once('dialog', async (dialog) => {
    await dialog.accept()
  })
  await page.getByRole('button', { name: 'Submit' }).click()
  await page.waitForTimeout(500)
})