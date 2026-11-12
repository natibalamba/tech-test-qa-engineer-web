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

    await page.screenshot({
        path: 'evidence/BUG-02-quantity-999.png',
        fullPage: true
    });

    await page
      .getByTestId('email-input')
      .fill('qa@test.com');

    await page.getByTestId('checkout-button').click();

    await page.waitForTimeout(3000);

    await page.getByTestId('orders-button').click();

    await page.waitForTimeout(2000);

    const ordersPageText = await page.locator('body').textContent();

    console.log('ORDERS PAGE:');
    console.log(ordersPageText);

    // Expected behavior:
    // order should not be created
    // validation error should be shown
    
    await expect(
      page.getByText('Cloud Atlas Run')
    ).not.toBeVisible();
  }
);