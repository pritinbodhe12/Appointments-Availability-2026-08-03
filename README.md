# HEALTHCARE-PLAYWRIGHT

Playwright automation project for OpenMRS O3 appointment availability flows.
It includes both direct Playwright specs and Playwright-BDD feature tests for the same appointment scenarios.

## Tech Stack

- Playwright Test
- Playwright-BDD
- TypeScript
- Allure reporting

## Project Structure

```text
src/
	pages/        Page objects for OpenMRS screens
	tests/        Direct Playwright specs for TC01-TC10
	bdd/
		features/   Gherkin feature files
		steps/      BDD step definitions
manual-tests/   Manual test case reference document
playwright.config.ts
playwright-bdd.config.ts
```

## What The Suite Covers

- Appointment Availability page loading
- Appointments calendar opening
- Current date selection
- Previous month navigation
- Future date selection
- Today's availability
- Past date selection handling
- Earliest Available option handling
- Next Available option handling

## Prerequisites

- Node.js installed
- npm installed
- Access to the OpenMRS O3 environment used by the tests

## Setup

1. Install dependencies:

```bash
npm install
```

2. Review environment values if needed:

```bash
copy .env.example .env
```

3. Run the browser install step if this is a fresh machine:

```bash
npx playwright install
```

## Running Tests

Run all Playwright tests:

```bash
npm test
```

Run direct spec tests only:

```bash
npx playwright test --project=chromium-tests
```

Run BDD tests only:

```bash
npx playwright test --project=chromium-bdd
```

Generate BDD specs from feature files:

```bash
npm run bdd:gen
```

## Reports And Outputs

- HTML report: `playwright-report/`
- Allure results: `allure-results/`
- Playwright test artifacts: `test-results/`
- Generated BDD specs: `.features-gen/`

## Notes

- The Playwright config uses two projects: `chromium-bdd` and `chromium-tests`.
- Direct test files live under `src/tests/*.spec.ts`.
- BDD feature files live under `src/bdd/features/*.feature`.
- BDD steps live under `src/bdd/steps/*.ts`.
- The login flow uses the OpenMRS O3 two-step username/password flow handled in `src/pages/LoginPage.ts`.

## Troubleshooting

- If login fails, confirm the OpenMRS credentials and location selection available in the target environment.
- If browser binaries are missing, rerun `npx playwright install`.
- If generated files are stale, delete `.features-gen/` and rerun `npm run bdd:gen`.
