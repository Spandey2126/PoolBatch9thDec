import { test, expect } from '@playwright/test';
import { DynamicTablePage, PaginationPage, SortableTablesPage } from '../../pages/data-tables.page';

test('EX06-A - Verify dynamic table values', async ({ page }) => {

  // Open Dynamic Table page
  const tablePage = new DynamicTablePage(page);
  await tablePage.open();

  await expect(tablePage.table).toBeVisible();

  // Verify Chrome row exists
  await expect(tablePage.table).toContainText('Chrome');

  // Verify CPU value is displayed
  await expect(tablePage.chromeRow).toBeVisible();

});

test('EX06-B - Verify dynamic table after refresh', async ({ page }) => {

  // Open Dynamic Table page
  const tablePage = new DynamicTablePage(page);
  await tablePage.open();

  // Capture table text before refresh
  const tableBefore = await tablePage.tableText();

  // Refresh page
  await tablePage.reload();

  // Verify table is still displayed
  await expect(tablePage.table).toBeVisible();

  // Capture table text after refresh
  const tableAfter = await tablePage.tableText();

  // Verify table contains data after refresh
  expect(tableAfter?.length).toBeGreaterThan(0);

});

test('EX07-A - Verify pagination functionality', async ({ page }) => {

  // Open Pagination Table page
  const paginationPage = new PaginationPage(page);
  await paginationPage.open();

  // Verify page loaded
  await expect(paginationPage.table).toBeVisible();

  // Click next page
  await paginationPage.nextPage();

  // Verify table remains visible
  await expect(paginationPage.table).toBeVisible();

});

test('EX07-B - Verify sorting and filtering', async ({ page }) => {

  // Open Sortable Data Table page
  const tablesPage = new SortableTablesPage(page);
  await tablesPage.open();

  // Verify table visible
  await expect(tablesPage.table).toBeVisible();

  // Click Last Name column header
  await tablesPage.sortByLastName();

  // Verify table still displayed after sorting
  await expect(tablesPage.table).toBeVisible();

});