import { test, expect } from '@playwright/test';

test.fail(
  'BUG-06 - Coupon discount should apply to the entire cart subtotal',
  async ({ page, request }) => {

    await request.post('/api/reset');

    await page.goto('/');

    await page
      .getByRole('article')
      .filter({ hasText: 'Hollow Lantern' })
      .getByTestId('add-to-cart')
      .click();

    await page
      .getByRole('article')
      .filter({ hasText: 'Cloud Atlas Run' })
      .getByTestId('add-to-cart')
      .click();

    await page.getByTestId('cart-button').click();

    await page.getByTestId('coupon-input').fill('SAVE10');

    await page.getByTestId('apply-coupon').click();

    await page.waitForTimeout(3000);

    await page.screenshot({
      path: 'evidence/BUG-06-coupon-applied.png',
      fullPage: true
    });

    const subtotalText = await page
      .getByTestId('subtotal')
      .textContent();

    const discountText = await page
      .getByTestId('discount')
      .textContent();

    const totalText = await page
      .getByTestId('total')
      .textContent();

    console.log('Subtotal:', subtotalText);
    console.log('Discount:', discountText);
    console.log('Total:', totalText);

    const subtotal = parseFloat(
      subtotalText!.replace(/[^0-9.]/g, '')
    );

    const actualDiscount = parseFloat(
      discountText!.replace(/[^0-9.]/g, '')
    );

    const expectedDiscount = Number(
      (subtotal * 0.10).toFixed(2)
    );

    console.log('Expected discount:', expectedDiscount);
    console.log('Actual discount:', actualDiscount);

    expect(actualDiscount).toBe(expectedDiscount);
  }
);