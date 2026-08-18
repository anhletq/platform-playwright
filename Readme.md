
# PlatformForge Automation Test

## Overview

This project contains automated test scripts for the PlatformForge Shop application using Playwright and TypeScript.

The framework is designed with:

- Page Object Model (POM)
- Data Driven Testing (JSON)
- API Setup & Cleanup
- Independent Test Execution
- HTML Reporting

---

## Tech Stack

- Playwright
- TypeScript
- Node.js

---

## Framework Design

### Design Pattern

- Page Object Model (POM)

### Test Data Management

- JSON data files
- Externalized test data

### Test Hooks

- beforeEach()

### API Integration

- API Setup Data
- API Cleanup Data

---

## Project Structure

```text
playwright/
│
├── pages/
│   ├── LoginPage.ts
│   ├── HomePage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── ProfilePage.ts
│   └── OrdersPage.ts
│
├── tests/
│   ├── tc01-login-blank.spec.ts
│   ├── tc02-add-single-product.spec.ts
│   ├── tc03-add-same-product-twice.spec.ts
│   ├── tc04-remove-item.spec.ts
│   ├── tc05-checkout-cod.spec.ts
│   ├── tc06-update-fullname.spec.ts
│   └── tc07-orders-page.spec.ts
│
├── testData/
│   ├── user.json
│   ├── login.json
│   ├── checkout.json
│   ├── profile.json
│   └── orders.json
│
├── utils/
│   └── apiHelper.ts
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Test Coverage

### TC01

Login fails when username and password are both blank.

### TC02

Add a single product to cart and verify quantity.

### TC03

Add the same product twice and verify quantity.

### TC04

Remove item from cart.

Covered scenarios:

- Remove single item using minus button
- Remove single item using X button
- Remove multiple products using X button

### TC05

Checkout succeeds with valid receiver information using COD payment method.

### TC06

Update Full Name through UI and clean up test data via API.

### TC07

Seed Order via API and verify the created order appears on the Orders page.

---

## Features Implemented

- Page Object Model (POM)
- Data Driven Testing
- Hooks (beforeEach)
- API Cleanup
- API Seed Data
- Independent Test Cases
- HTML Report

---

## Run Tests

```bash
npx playwright test
```

Or for PowerShell environments:

```bash
npx.cmd playwright test
```

---

## Run Tests in Headed Mode

```bash
npx.cmd playwright test --headed
```

---

## Open HTML Report

```bash
npx.cmd playwright show-report
```

---

## Result

```text
8 Passed
```

All implemented scenarios are executed successfully.
