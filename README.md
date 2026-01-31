# ITPM Assignment 1 - Web Testing

This project contains automated tests for the Swift Translator website using Playwright.

## Test Target
**Website:** https://www.swifttranslator.com/

Sometimes test fails due to swifttranslator.com errors

## Prerequisites
Before running the tests, make sure you have Node.js installed on your machine.

## Setup Instructions

### 1. Install Dependencies
First, install all required packages:
```bash
npm install
```

### 2. Install Playwright Browsers
Playwright needs to download browser binaries for testing:
```bash
npx playwright install
```

## Running Tests

### Basic Test Execution
To run all tests in headless mode:
```bash
npm test
```
or
```bash
npx playwright test
```

### Test Execution Options

**Run tests with browser UI visible:**
```bash
npm run head
```

**Interactive test runner with visual interface:**
```bash
npm run ui
```

**Debug mode for troubleshooting:**
```bash
npm run test:debug
```

## Viewing Test Results

After tests complete, view the detailed report:
```bash
npm run report
```

This opens an interactive HTML report in your browser showing test results, screenshots, and failure details.

## Test Structure
- `tests/` - Contains all test files
- `test-results/` - Generated test artifacts and failure screenshots
- `playwright-report/` - HTML test reports

## Troubleshooting
- If tests fail to run, ensure all dependencies are installed with `npm install`
- For browser-related issues, try reinstalling browsers with `npx playwright install`
- Check that the target website is accessible before running tests