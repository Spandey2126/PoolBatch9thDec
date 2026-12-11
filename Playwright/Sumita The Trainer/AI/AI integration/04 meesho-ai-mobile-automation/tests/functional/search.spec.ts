import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';
import { SearchResultsPage } from '../../src/pages/search-results.page';
import { env } from '../../src/utils/env';

test.describe('Meesho mobile web - search', () => {
  test('searches using a safe synthetic product term', async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    await home.open('/');
    await home.dismissOptionalPopups();
    await home.search(env.defaultSearchTerm);
    await results.verifyResults(env.defaultSearchTerm);
  });

  test('empty search does not crash the page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open('/');
    await home.dismissOptionalPopups();
    if (await home.searchInput.isVisible()) {
      await home.searchInput.fill('');
      await home.searchInput.press('Enter');
    }
    await expect(page.locator('body')).toBeVisible();
  });
});
