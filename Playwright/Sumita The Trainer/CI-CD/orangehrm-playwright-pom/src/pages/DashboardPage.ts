import { expect, Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly pageHeading: Locator;
  readonly userMenu: Locator;
  readonly myInfoMenu: Locator;
  readonly dashboardWidgets: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'Dashboard' });
    this.userMenu = page.locator('.oxd-userdropdown-tab');
    this.myInfoMenu = page.getByRole('link', { name: 'My Info' });
    this.dashboardWidgets = page.locator('.orangehrm-dashboard-widget');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/dashboard/);
    await expect(this.pageHeading).toBeVisible();
    await expect(this.userMenu).toBeVisible();
  }

  async openMyInfo(): Promise<void> {
    await this.myInfoMenu.click();
    await expect(this.page).toHaveURL(/viewPersonalDetails/);
  }
}
