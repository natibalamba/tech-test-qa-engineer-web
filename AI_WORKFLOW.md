# AI_WORKFLOW.md

## AI Tools Used

During this assessment I used the following AI tools:

- Copilot (analysis, test design, SQL validation queries, and Playwright automation support)
- Playwright Codegen (locator discovery and UI automation development)
- Postman AI suggestions (request generation and API inspection)

The goal was to accelerate repetitive activities while keeping all validation, defect confirmation, and severity assessment under manual review.

---

## Representative Prompts

### Prompt 1

> Generate a Playwright API test that verifies a user cannot access orders belonging to another user.

**Outcome**

Generated the initial automation structure for BUG-01. The test was later adapted to dynamically create its own order instead of relying on hardcoded order IDs.

---

### Prompt 2

> Create SQL queries that validate order totals, stock updates, and invalid quantities for a SQLite database.

**Outcome**

Provided a starting point for SQL validation. The queries were reviewed and adjusted after inspecting the actual database schema and results.

---

### Prompt 3

> Generate Playwright tests for coupon validation and checkout calculations.

**Outcome**

Produced reusable test structures that were adapted to the application's actual locators and business rules.


---

## Example Where AI Was Wrong

During automation development, AI initially suggested using a fixed order ID when validating authorization on the Orders API.

Example:

```http
GET /api/orders/4
```

This approach was unreliable because order IDs changed after database resets and application restarts.

The issue was identified when Playwright returned inconsistent results and the test became unstable.

The solution was to create a new order during test execution and dynamically retrieve the generated order ID, making the test repeatable and independent.

---

## What I Would Not Delegate to AI

I would not rely solely on AI for:

- Exploratory testing
- Final bug validation
- Severity assessment without business context
- Root cause analysis
- Deciding whether a behavior is actually a defect
- Security and authorization testing conclusions

AI was used to accelerate documentation and automation, but all defects, test results, and conclusions were manually verified before being included in the final submission.

---

## Summary

AI significantly accelerated test automation, SQL query creation, and documentation. However, all reported defects were reproduced manually and validated through the UI, API responses, and database inspection before being reported.
