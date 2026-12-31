# Cypress BDD and Page Object framework

[![CI](https://github.com/syed-ahamed-g-s-mohideen/cypress-bdd-pom-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/syed-ahamed-g-s-mohideen/cypress-bdd-pom-framework/actions/workflows/ci.yml)

End-to-end tests written as Cucumber features and run by Cypress, with page objects for everything that touches the
browser. They document the business rules of the public
[ProtoCommerce practice shop](https://rahulshettyacademy.com/angularpractice/shop): cart pricing and edits, checkout
and delivery, and shopper registration. No account or key is needed.

## What is covered

- `cypress/e2e/shop/catalogue.feature`: the four phones and the price shown on each card.
- `cypress/e2e/shop/cart.feature`: quantity recalculations (`Scenario Outline`), a phone added twice, item removal with
  multi-column data tables, odd quantities and empty-cart totals.
- `cypress/e2e/shop/checkout.feature`: cart quantities, unit prices and totals, placing a delivery order, country
  suggestions, the terms box and dialog, and closing the confirmation.
- `cypress/e2e/registration/registration.feature`: shopper registration with every control, the empty form, validation
  messages (`Scenario Outline`) and the disabled employment option.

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
| `npm run test:unit` | unit tests of the helpers, with the Node test runner |
| `npm test` | lint, unit tests, then every scenario |

Each run writes a Cucumber report to `cypress/reports/cucumber.html`. The latest published run is available as a
[live Cucumber report](https://syed-ahamed-g-s-mohideen.github.io/cypress-bdd-pom-framework/).

## How it is organised

```text
cypress/
  e2e/<module>/<topic>.feature             what is tested, in Gherkin
  support/step_definitions/<page>.js       one short function per step, calling a page object
  support/pages/<name>Page/<name>Page.js   what a user can do and see on one page
  support/pages/<name>Page/selectors.js    where its elements are
  support/utils/                           helpers that belong to no page: amounts, forms, text, options, tables
unit/                                      unit tests of the helpers that need no browser
cypress.config.js                          Cypress, the preprocessor and esbuild
jsconfig.json                              import aliases (@pages/...)
```

- A step definition never calls `cy`. A lint rule enforces it, so a changed page is fixed in one place.
- Each page has a `configure...` method, which takes one object of what to set or press and verifies the result, and a
  `check...` method, which takes one object of what should be on screen. A key that is left out is left alone, and a
  key the method does not know is refused.
- In a feature, one `I fill in the ... form:` step and one `... form shows:` step take those keys as a two column table.
- ESLint requires a JSDoc comment on every declared function, method, class, constructor and step definition. Inline
  callbacks are left out.
- Test data is in the feature, as step arguments and data tables.
- Imports use aliases, such as `@pages/cartPage/cartPage.js` and `@utils/amounts.js`.

## Continuous integration

GitHub Actions lints, runs the unit tests and runs the `@smoke` scenarios on every push and pull request. Every
scenario runs on Mondays, or
when started by hand. The Cucumber HTML report is attached to every run, screenshots are attached on failure, and the
full run publishes the [live Cucumber report](https://syed-ahamed-g-s-mohideen.github.io/cypress-bdd-pom-framework/) to
GitHub Pages.

## Limits

The shop belongs to someone else. When it is down or changes, the tests fail.

It also has faults that a real shop should not have. Each has a scenario named "Known defect" and tagged
`@known-defect`, which passes while the fault is there and fails once it is fixed:

- Every card shows $24.99, and the cart charges a different amount in rupees.
- A negative quantity gives a negative total.
- An emptied quantity box is still charged for the last quantity.
- The cart is lost when the shopper continues shopping, but keeps the phones after they are ordered.
- Opening the terms from their link also accepts them.
- An order is taken without accepting the terms, without a delivery country, and for an empty cart.
- A registration form without a name and an email is accepted, and so is a badly formed email.
