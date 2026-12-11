import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for the table whose contents may change dynamically. */
export class DynamicTablePage extends BasePage {
  protected readonly path = '/dynamic-table';
  readonly table: Locator;
  readonly chromeRow: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.locator('table');
    this.chromeRow = page.locator('tbody tr').filter({ hasText: 'Chrome' });
  }

  async tableText(): Promise<string | null> {
    return this.table.textContent();
  }
}

/** Page object for navigating the table's paginated result set. */
export class PaginationPage extends BasePage {
  protected readonly path = '/pagination';
  readonly table: Locator;
  readonly nextLink: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.locator('table');
    this.nextLink = page.getByRole('link', { name: 'Next' });
  }

  async nextPage(): Promise<void> {
    await this.nextLink.click();
  }
}

/** Page object for reading and sorting the site's tabular data. */
export class SortableTablesPage extends BasePage {
  protected readonly path = '/tables';
  readonly table: Locator;
  readonly firstRow: Locator;
  readonly rows: Locator;
  readonly lastNameHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.locator('table').first();
    this.firstRow = this.table.locator('tbody tr').first();
    this.rows = this.table.locator('tbody tr');
    this.lastNameHeader = page.getByRole('columnheader', { name: /Last Name/i });
  }

  async sortByLastName(): Promise<void> {
    await this.lastNameHeader.click();
  }
}

/** Page object for opening individual HTTP status-code examples. */
export class StatusCodesPage extends BasePage {
  protected readonly path = '/status-codes';

  constructor(page: Page) {
    super(page);
  }

  async openStatus(code: string): Promise<void> {
    await this.page.getByRole('link', { name: code }).click();
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }
}
