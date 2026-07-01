# Playwright Automation Assignment

## Project Overview

This project automates UI testing for the SauceDemo e-commerce website using Playwright with JavaScript.

## Framework Choice

- Playwright Test
- JavaScript
- Page Object Model (POM)

## Why Playwright?

- Fast execution
- Built-in auto-waiting
- Cross-browser support (Chromium, Firefox, WebKit)
- Supports both UI and API testing
- Easy setup with built-in HTML reports

## Test Coverage

### Positive Tests
- Valid Login
- Add Product to Cart
- Checkout Product
- Logout

### Negative Tests
- Invalid Password
- Invalid Username
- Empty Username
- Empty Password
- Locked-Out User

## How to Run

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test
```

View HTML report:

```bash
npx playwright show-report
```

## Future Enhancements

- Parallel execution across browsers
- Allure reporting
- Data-driven testing
- Environment-based configuration
- Docker integration
- Jenkins/GitHub Actions CI/CD