import { test, expect } from '@playwright/test';

test.fail(
  'BUG-03 - Checkout should decrease stock by quantity purchased',
  async ({ request }) => {

    await request.post('/api/reset');

    // Get product stock before checkout
    const productBeforeResponse = await request.get(
      '/api/products/1'
    );

    expect(productBeforeResponse.ok()).toBeTruthy();

    const productBefore = await productBeforeResponse.json();

    const initialStock = productBefore.stock;

    // Add 5 units of product 1 to the cart for User 1

    const addToCartResponse = await request.post(
      '/api/cart/items',
      {
        headers: {
          'X-User-Id': '1'
        },
        data: {
          productId: 1,
          quantity: 5
        }
      }
    );

    expect(addToCartResponse.ok()).toBeTruthy();

    // Checkout

    const checkoutResponse = await request.post(
      '/api/checkout',
      {
        headers: {
          'X-User-Id': '1'
        },
        data: {
          email: 'qa@test.com'
        }
      }
    );

    expect(checkoutResponse.ok()).toBeTruthy();

    // Retrieve product stock after checkout

    const productAfterResponse = await request.get(
      '/api/products/1'
    );

    expect(productAfterResponse.ok()).toBeTruthy();

    const productAfter = await productAfterResponse.json();

    // Business rule:
    // final stock = initial stock - quantity purchased

    expect(productAfter.stock).toBe(
      initialStock - 5
    );
  }
);