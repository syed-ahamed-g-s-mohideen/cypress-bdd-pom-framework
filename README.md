# Cypress BDD and Page Object framework

[![CI](https://github.com/syed-ahamed-g-s-mohideen/cypress-bdd-pom-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/syed-ahamed-g-s-mohideen/cypress-bdd-pom-framework/actions/workflows/ci.yml)

End-to-end tests written as Cucumber features and run by Cypress, with page objects for everything that touches the
browser. They document the business rules of the public
[ProtoCommerce practice shop](https://rahulshettyacademy.com/angularpractice/shop) — cart pricing and edits, checkout
and delivery, and shopper registration. No account or key is needed.

## What is covered

- `cypress/e2e/shop/cart.feature` — quantity recalculations (`Scenario Outline`), item removal with multi-column data
  tables and empty-cart totals.
- `cypress/e2e/shop/checkout.feature` — cart quantities, unit prices and totals, placing a delivery order, and
  unsupported delivery countries.
- `cypress/e2e/registration/registration.feature` — shopper registration, validation messages (`Scenario Outline`) and
  disabled employment options.

## Tools

Cypress 16, [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor),
esbuild and ESLint 10 with JSDoc, SonarJS, Cypress and import rules.

## Run it

Needs Google Chrome and Node 22.22, 24.15 or 26 and later. Cypress 16 does not support Node 25.

```bash
git clone https://github.com/syed-ahamed-g-s-mohideen/cypress-bdd-pom-framework.git
cd cypress-bdd-pom-framework
npm ci
npm run cy:run          # every scenario, headless
```

| Command | What it does |
|---|---|
| `npm run cy:open` | opens Cypress, to pick a feature and watch it |
| `npm run cy:smoke` | scenarios tagged `@smoke` |
| `npm run cy:regression` | scenarios tagged `@regression` |
| `npm run cy:run -- --expose tags="not @smoke"` | any Cucumber tag expression, such as `@known-defect` |
| `npm run lint` | checks the code |
| `npm test` | lint, then every scenario |

Each run writes a Cucumber report to `cypress/reports/cucumber.html`. The latest published run is available as a
[live Cucumber report](https://syed-ahamed-g-s-mohideen.github.io/cypress-bdd-pom-framework/).

## How it is organised

```text
cypress/
  e2e/<module>/<topic>.feature             what is tested, in Gherkin
  support/step_definitions/<page>.js       one line per step, calling a page object
  support/pages/<name>Page/<name>Page.js   what a user can do on one page
  support/pages/<name>Page/selectors.js    where its elements are
cypress.config.js                          Cypress, the preprocessor and esbuild
jsconfig.json                              import aliases (@pages/...)
```

- A step definition never calls `cy`. A lint rule enforces it, so a changed page is fixed in one place.
- Test data is in the feature, as step arguments and data tables.
- Imports use aliases, such as `@pages/cartPage/cartPage.js`.

## Continuous integration

GitHub Actions lints and runs the `@smoke` scenarios on every push and pull request. Every scenario runs on Mondays, or
when started by hand. The Cucumber HTML report is attached to every run, screenshots are attached on failure, and the
full run publishes the [live Cucumber report](https://syed-ahamed-g-s-mohideen.github.io/cypress-bdd-pom-framework/) to
GitHub Pages.

## Limits

The shop belongs to someone else. When it is down or changes, the tests fail.

It also does three things that a real shop should not. Each has a scenario named "Known defect" and tagged
`@known-defect`, which passes while the fault is there and fails once it is fixed:

- An order is taken without accepting the terms.
- The cart is lost when the shopper continues shopping.
- A registration form without a name and an email is accepted.
