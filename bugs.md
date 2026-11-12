# BUGS.md

## BUG-01: Users can access orders belonging to other users

- **Severity:** Critical
- **Justification:** Users can access orders that belong to other accounts, resulting in an authorization and data privacy breach.
- **Environment:** UI and API (Chrome, Desktop)

### Steps to reproduce

1. Go to http://localhost:3000.
2. Sign in as User A.
3. Add a product to the cart.
4. Complete checkout.
5. Open **My Orders** and note the order ID.
6. Switch to User B.
7. Open **My Orders** or call:
   ```http
   GET /api/orders/{orderId}
   X-User-Id: <UserB>
   ```
8. Observe the response.

### Expected

Users should only be able to access their own orders.

### Actual

User B can access orders belonging to User A.

### Evidence

- Playwright API test: `tests/api/orders.spec.ts`
- Screenshots: BUG-01-User-order-Postman, BUG-01-User-order-UI

---

## BUG-02: User can place orders exceeding available stock

- **Severity:** Critical
- **Justification:** The application allows invalid orders that exceed available inventory, leading to inventory inconsistencies and potential overselling.
- **Environment:** Chrome Desktop

### Steps to reproduce

1. Go to http://localhost:3000.
2. Sign in as any user.
3. Add a game to the cart.
4. Open the cart.
5. Change quantity to a value greater than the available stock.
6. Enter a valid email.
7. Click **Place Order**.

### Expected

The application should reject quantities greater than available stock and prevent order creation.

### Actual

The order is successfully created.

### Evidence

- Playwright UI test: `tests/ui/cart.spec.ts`
- Screenshots: BUG-02-quantity-999

---

## BUG-03: Checkout does not reduce stock by purchased quantity

- **Severity:** Critical
- **Justification:** Product inventory becomes inaccurate after checkout, potentially allowing products to be oversold.
- **Environment:** API and UI

### Steps to reproduce

1. Go to http://localhost:3000.
2. Sign in as any user.
3. Add **Cloud Atlas Run** to the cart.
4. Set quantity to 5.
5. Complete checkout.
6. Observe stock values.

### Expected

Stock should decrease by the quantity purchased.

### Actual

Stock decreases by only one unit regardless of purchased quantity.

### Evidence

- Playwright API test: `tests/api/checkout.spec.ts`
- Screenshots: BUG-03-DB-Order

---

## BUG-04: Negative quantities can be ordered

- **Severity:** High
- **Justification:** The system accepts invalid quantities, violating business rules and potentially corrupting order and inventory data.
- **Environment:** Chrome Desktop

### Steps to reproduce

1. Go to http://localhost:3000.
2. Sign in as any user.
3. Add a product to the cart.
4. Open the cart.
5. Enter `-1` as quantity.
6. Complete checkout.

### Expected

The system should reject quantities lower than 1.

### Actual

The order is created with a negative quantity.

### Evidence

- BUG-04-Postman-Add2cart
- BUG-04-Postman-Cart-Check
- BUG-04-Order-Confirmation
- BUG-04-UI-Cart

---

## BUG-05: Expired coupon is applied to the cart

- **Severity:** High
- **Justification:** Expired promotions are accepted and discounts are applied, leading to incorrect pricing and revenue loss.
- **Environment:** API and UI

### Steps to reproduce

1. Go to http://localhost:3000.
2. Add a product to the cart.
3. Enter coupon code `LAUNCH50`.
4. Observe cart totals.

### Expected

Expired coupons should be rejected.

### Actual

Coupon `LAUNCH50` is accepted and a discount is applied.

### Evidence

Playwright API test: `tests/api/coupons.spec.ts`

Response:

```json
{
  "coupon": "LAUNCH50",
  "subtotal": 39.98,
  "discount": 19.99,
  "total": 19.99
}
```

---

## BUG-06: Coupon discount is applied incorrectly

- **Severity:** High
- **Justification:** Discount calculations are incorrect, causing customers to receive inaccurate pricing.
- **Environment:** Chrome Desktop

### Steps to reproduce

1. Go to http://localhost:3000.
2. Add multiple products to the cart.
3. Increase quantities.
4. Apply coupon `SAVE10`.
5. Observe totals.

### Expected

The discount should equal 10% of the entire cart subtotal.

### Actual

A significantly smaller discount is applied.

### Evidence

- Playwright UI test: `tests/ui/checkout.spec.ts`
- Screenshots: BUG-06-coupon-applied

---

## BUG-07: Search is case sensitive

- **Severity:** Medium
- **Justification:** Search results do not comply with documented requirements and make products harder to discover.
- **Environment:** Chrome Desktop

### Steps to reproduce

1. Go to http://localhost:3000.
2. Enter `hollow` in the search box.

### Expected

The game **Hollow Lantern** should appear in results.

### Actual

The message **"No games found."** is displayed.

### Evidence

- Playwright UI test: `tests/ui/search.spec.ts`
- Screenshots: BUG-07-search-case-insensitive

---

## BUG-08: Sort by Price is incorrect

- **Severity:** Medium
- **Justification:** Users cannot reliably sort products by price, affecting product discovery.
- **Environment:** Chrome Desktop

### Steps to reproduce

1. Go to http://localhost:3000.
2. Select **Price: Low to High**.
3. Observe product order.

### Expected

Products should be displayed in ascending price order.

### Actual

Products are displayed in an incorrect order.

### Evidence

- Screenshots: BUG-08-SortByPriceL2H and BUG-08-SortByPriceH2L

---

## BUG-09: Monetary values show floating-point precision errors

- **Severity:** Medium
- **Justification:** Currency values are displayed incorrectly, violating the requirement that all amounts must be shown with exactly two decimal places.
- **Environment:** Chrome Desktop

### Steps to reproduce

1. Go to http://localhost:3000.
2. Add Bubble Blasters to the cart.
3. Set quantity to 5.
4. Open the cart.

### Expected

```text
Subtotal: $199.95
```

### Actual

```text
Subtotal: $199.95000000000002
```

### Evidence

- Screenshots: BUG-09-FloatingValues

---

## BUG-10: User-specific checkout state persists after switching users

- **Severity:** Low
- **Justification:** Data entered by one user remains visible to another user after switching accounts, causing confusion and minor information leakage.
- **Environment:** Chrome Desktop

### Steps to reproduce

1. Sign in as User A.
2. Add a product to the cart.
3. Enter an email address and coupon code.
4. Switch to User B.
5. Open the cart.

### Expected

Checkout data should be reset when changing users.

### Actual

Previously entered values remain visible.

### Evidence

- Screenshot: BUG-10-UserData