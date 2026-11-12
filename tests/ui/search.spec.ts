import { test, expect } from '@playwright/test';

test.fail(
  'BUG-07 - Search should be case insensitive',
  async ({ page, request }) => {

    await request.post('/api/reset');

    await page.goto('/');

    await page.getByTestId('search-input').fill('hollow');
    await page.waitForTimeout(3000);

    await page.screenshot({
      path: 'evidence/BUG-07-search-case-insensitive.png',
      fullPage: true
    });

    // Game should be visible regardless of case
    await expect(
      page.getByText('Hollow Lantern')
    ).toBeVisible();

    // Y NO debería aparecer el mensaje de vacío
    await expect(
      page.getByText('No games found.')
    ).not.toBeVisible();
  }
);
