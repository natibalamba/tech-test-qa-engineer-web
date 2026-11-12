## Cart + Coupon + Checkout Test Cases

| ID | Scenario | Type | Expected Result |
|----|----------|------|----------------|
| TC-001 | Checkout with valid coupon (SAVE10) | Happy Path | Order created and 10% discount applied |
| TC-002 | Checkout without coupon | Happy Path | Order created successfully |
| TC-003 | Add multiple products to cart | Happy Path | Cart displays correct items and totals |
| TC-004 | Apply SAVE10 coupon | Happy Path | 10% discount applied |
| TC-005 | Apply WELCOME5 coupon | Happy Path | 5% discount applied |
| TC-006 | Coupon code is case-insensitive | Positive | save10 accepted successfully |
| TC-007 | Apply expired coupon LAUNCH50 | Negative | Coupon rejected |
| TC-008 | Quantity equals available stock | Boundary | Order can be completed |
| TC-009 | Quantity greater than stock | Negative | Validation error displayed |
| TC-010 | Quantity equals 1 | Boundary | Product added successfully |
| TC-011 | Quantity equals 0 | Boundary | Validation error displayed |
| TC-012 | Negative quantity | Negative | Validation error displayed |
| TC-013 | Decimal quantity | Negative | Validation error displayed |
| TC-014 | Checkout with empty cart | Negative | Checkout blocked |
| TC-015 | Invalid email address | Negative | Validation error displayed |
| TC-016 | Empty email address | Negative | Validation error displayed |
| TC-017 | Stock update after checkout | Validation | Stock reduced by purchased quantity |
| TC-018 | Validate cart totals | Validation | Correct subtotal and total |
| TC-019 | Validate SAVE10 calculation | Validation | Discount equals 10% of subtotal |
| TC-020 | Validate currency formatting | Validation | Amounts displayed with 2 decimals |

## Regression Suite

For every pull request, I would execute a regression suite focused on high-risk business flows: product search, cart management, coupon validation, checkout completion, stock updates, order creation, and authorization checks to ensure users can only access their own orders.

I would also include API validations for discount calculations, inventory updates, and checkout rules because defects in these areas directly impact customers and revenue.

I would leave out exploratory testing, cross-browser testing, mobile-specific validations, visual checks, and extensive negative testing, as these activities are better suited for release validation and scheduled regression cycles.
