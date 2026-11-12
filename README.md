# Pixel Market QA Technical Assessment

## Overview

This repository contains my submission for the QA Engineer technical assessment.

The deliverables include:

- `BUGS.md` - Defect reports ordered by severity.
- `TEST_CASES.md` - Test design for Cart, Coupon, search, sort by, and Checkout flows.
- `SQL.md` - SQL validation queries and results.
- `AI_WORKFLOW.md` - Documentation of AI-assisted workflow.
- `tests/` - Automated UI and API tests built with Playwright.

---

## Environment

- Node.js 22+
- Playwright
- Chrome / Chromium

---

## Installation

Install Playwright dependencies:

```bash
npm install
npx playwright install
```

---

## Run the application

```bash
npm start
```

Application URL:

```text
http://localhost:3000
```

---

## Execute automated tests

Run all tests:

```bash
npx playwright test
```

Run API tests only:

```bash
npx playwright test tests/api
```

Run UI tests only:

```bash
npx playwright test tests/ui
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

---

## View Playwright Report

```bash
npx playwright show-report
```

---

## Automated Test Coverage

### API Tests

| Test | Related Bug |
|--------|--------|
| Orders authorization | BUG-01 |
| Stock update after checkout | BUG-03 |
| Expired coupon validation | BUG-05 |

### UI Tests

| Test | Related Bug |
|--------|--------|
| Search case insensitivity | BUG-07 |
| Quantity exceeds stock validation | BUG-02 |
| Coupon discount calculation | BUG-06 |

---

## Known Defects

Some automated tests are intentionally marked using Playwright's:

```ts
test.fail()
```

These tests document confirmed defects reported in `BUGS.md`.

The tests are expected to fail until the corresponding issues are fixed.

---

## Trade-offs

Due to the time-boxed nature of the exercise, testing efforts focused on:

- Authorization and data isolation
- Cart validations
- Coupon validation and calculations
- Checkout logic
- Inventory consistency
- Search functionality
- Sort by functionality

Additional time would have been used to:

- Expand mobile coverage
- Add cross-browser validation
- Improve Page Object Model structure
- Add GitHub Actions CI workflow
- Increase API negative test coverage