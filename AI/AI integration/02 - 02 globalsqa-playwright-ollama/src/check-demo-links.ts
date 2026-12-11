import { expect, type Page } from '@playwright/test';
import { demoGroups } from './demo-links';

export async function checkDemoLinks(page: Page): Promise<void> {
  const table = page.locator('.price_table_holder');
  await expect(table, 'One demo component table must exist').toHaveCount(1);
  await expect(table).toBeVisible();
  await expect(table.locator('.price_column')).toHaveCount(demoGroups.length);

  for (const group of demoGroups) {
    const column = table.locator('.price_column').filter({
      has: page.locator('.price_column_title', { hasText: new RegExp(`^${group.heading}$`) }),
    });
    await expect(column, `Group: ${group.heading}`).toHaveCount(1);
    await expect(column.locator('.price_column_title')).toBeVisible();
    const links = column.locator('.price_footer a');
    await expect(links, `Link count in ${group.heading}`).toHaveCount(group.links.length);
    for (const label of group.links) {
      const link = column.getByRole('link', { name: label, exact: true, includeHidden: true });
      await expect(link, `Unique link: ${group.heading} / ${label}`).toHaveCount(1);
      // Soft assertions report multiple hidden links in one run without an early exit.
      await expect.soft(link, `Visible: ${group.heading} / ${label}`).toBeVisible();
      console.log(`[Visibility] ${group.heading} / ${label}: ${await link.isVisible()}`);
    }
  }
}
