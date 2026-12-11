import { Page } from '@playwright/test';

export class DropdownPage {

  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto(
      'https://www.globalsqa.com/demo-site/select-dropdown-menu/'
    );
  }

  async selectCountry(country: string) {
    await this.page.locator('select')
      .selectOption({ label: country });
  }
}
