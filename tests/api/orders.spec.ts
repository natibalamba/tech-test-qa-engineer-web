import { test, expect } from '@playwright/test';

test.fail(
  'BUG-02 - User should not be able to order more than available stock',
  async ({ page, request }) => {

    await request.post('/api/reset');

    await page.goto('/');

    await page
      .getByRole('article')
      .filter({ hasText: 'Cloud Atlas Run' })
      .getByTestId('add-to-cart')
      .click();

    await page.getByTestId('cart-button').click();

    const quantityInput = page.locator('input[type="number"]').first();

    await quantityInput.fill('999');

    await page
      .getByTestId('email-input')
      .fill('qa@test.com');

    await page
      .getByTestId('checkout-button')
      .click();

    // Expected behavior:
    // order should not be created
    // validation error should be shown

    await expect(
      page.getByText(/stock|available|quantity/i)
    ).toBeVisible();
  }
);