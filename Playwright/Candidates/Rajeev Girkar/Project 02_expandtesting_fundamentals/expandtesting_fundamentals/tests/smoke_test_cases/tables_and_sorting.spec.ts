import { test, expect } from '@playwright/test';
import { SortableTablesPage } from '../../pages/data-tables.page';

test('EX46-A - Verify table row data', async ({ page }) => {

  // Open Sortable Data Tables page
  const tablesPage = new SortableTablesPage(page);
  await tablesPage.open();

  // Verify table visible
  await expect(tablesPage.table).toBeVisible();

  // Verify first row data exists
  await expect(tablesPage.firstRow).toBeVisible();

  // Verify row contains values
  await expect(tablesPage.firstRow).not.toHaveText('');

});

test('EX46-B - Verify column sorting', async ({ page }) => {

  // Open Sortable Data Tables page
  const tablesPage = new SortableTablesPage(page);
  await tablesPage.open();

  // Verify table visible
  await expect(tablesPage.table).toBeVisible();

  // Click Last Name column header
  await tablesPage.sortByLastName();

  // Verify table still displayed after sorting
  await expect(tablesPage.table).toBeVisible();

  // Verify rows still exist
  await expect(
    tablesPage.rows
  ).toHaveCount(4);

});