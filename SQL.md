# SQL.md

## 1. Which orders have a total that does not equal SUM(quantity × unit_price) − discount of their items?

### Query

```sql
SELECT
    o.id,
    o.user_id,
    o.total,
    o.discount,
    ROUND(SUM(oi.quantity * oi.unit_price), 2) AS calculated_subtotal,
    ROUND(SUM(oi.quantity * oi.unit_price) - o.discount, 2) AS expected_total
FROM orders o
JOIN order_items oi
    ON o.id = oi.order_id
GROUP BY o.id
HAVING ROUND(o.total, 2) <>
       ROUND(SUM(oi.quantity * oi.unit_price) - o.discount, 2);
```

### Result

No orders with incorrect totals were found.

All orders matched the expected formula:

```text
SUM(quantity × unit_price) − discount = total
```

---

## 2. After placing an order through the UI, which query proves whether the stock was reduced correctly?

### Query

Query before placing an order

```sql
    SELECT
    id,
    title,
    stock
    FROM products
    WHERE id = 2;
```
### Result

| id | title | stock |
|----|-------|-------|
| 2 | Pixel Farmers | 40 |

Query post order

```sql
SELECT
    o.id AS order_id,
    p.id AS product_id,
    p.title,
    oi.quantity AS purchased_quantity,
    p.stock AS current_stock
FROM orders o
JOIN order_items oi
    ON o.id = oi.order_id
JOIN products p
    ON p.id = oi.product_id
WHERE o.id = 5;
```

### Result

| order_ID | product_id | purchased_quantity | current_stock |
|-----------|----------|-------------------|---------------|
| 5 | 2 | Pixel Farmers | 5 | 39 |

Expected stock after purchase:

```text
Initial stock = 40
Purchased quantity = 5

Expected stock = 35
Actual stock = 39
```

This confirms that stock was reduced by only one unit instead of the purchased quantity, reproducing BUG-03.

---

## 3. Are there any order items with a quantity ≤ 0?

### Query

```sql
SELECT
    order_id,
    product_id,
    quantity
FROM order_items
WHERE quantity <= 0;
```

### Result

| Order ID | Product ID | Quantity |
|-----------|------------|----------|
| 3 | 1 | -9 |

The query returned order items with invalid quantities, confirming that negative quantities can be persisted in the database and reproducing BUG-04.