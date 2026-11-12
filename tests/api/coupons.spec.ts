import { test, expect } from '@playwright/test';

test.fail(
  'BUG-05 - Expired coupon should be rejected',
  async ({ request }) => {

    await request.post('/api/reset');

    await request.post('/api/cart/items', {
      headers: {
        'X-User-Id': '1'
      },
      data: {
        productId: 1,
        quantity: 2
      }
    });

    await request.post('/api/cart/coupon', {
      headers: {
        'X-User-Id': '1'
      },
      data: {
        code: 'LAUNCH50'
      }
    });

    const cartResponse = await request.get('/api/cart', {
      headers: {
        'X-User-Id': '1'
      }
    });

    const cart = await cartResponse.json();

    console.log('CART RESPONSE:');
    console.log(JSON.stringify(cart, null, 2));

    expect(cart.discount).toBe(0);
  }
);