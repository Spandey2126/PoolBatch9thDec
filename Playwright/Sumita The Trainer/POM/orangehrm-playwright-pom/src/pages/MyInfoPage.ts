import { expect, Locator, Page } from '@playwright/test';

export class MyInfoPage {
  readonly page: Page;
  readonly personalDetailsHeading: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.personalDetailsHeading = page.getByRole('heading', { name: 'Personal Details' });
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.employeeIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
    this.saveButtons = page.getByRole('button', { name: 'Save' });
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/viewPersonalDetails/);
    await expect(this.personalDetailsHeading).toBeVisible();
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
  }

  async getEmployeeName(): Promise<{ firstName: string; middleName: string; lastName: string }> {
    return {
      firstName: await this.firstNameInput.inputValue(),
      middleName: await this.middleNameInput.inputValue(),
      lastName: await this.lastNameInput.inputValue()
    };
  }
}
