# StoreGuard | Browser testing for online stores

A shopper adds a €49 backpack. The subtotal updates, but the cart icon still reads zero. Would they click again and order two? StoreGuard checks what shoppers see as they sign in and add products to their carts.

![StoreGuard browser tests for sign-in and cart updates](docs/portfolio/Playwright.png)

[Compare the counters (MP4)](docs/portfolio/Playwright-Demo.mp4?raw=true) · [Read the case study (PDF)](docs/portfolio/Playwright.pdf) · [Run the tests](#run-the-tests)

## What the tests cover

The **Playwright and TypeScript** suite uses SauceDemo for sign-in and cart tests. A separate set of tests uses Playwright’s API mocking demo.

| Area | Scenarios | What the tests check |
| --- | ---: | --- |
| [Sign-in](tests/login.spec.ts) | 6 | A valid login opens the inventory. Missing fields, invalid credentials and a locked account produce the expected errors. |
| [Cart](tests/inventory.spec.ts) | 5 | Each of three products updates the cart count individually. Two more tests check the count after adding two and three products. |
| [API mocking](tests/mocking.spec.ts) | 5 | The browser displays replacement data and modified responses. Other cases simulate a failed request and let the original request through. |

The [authentication setup](tests/auth.setup.ts) saves a demo session so the cart tests can start on the inventory page. [Shared fixtures](fixtures/fixtures.ts) provide the [login](pages/LoginPage.ts) and [inventory](pages/InventoryPage.ts) page objects.

## Cart counter example

The example below uses a **deliberately introduced bug in a separate demo store**. It illustrates the risk behind the cart tests. The SauceDemo tests check the cart button’s accessible item count.

![A staged cart bug with one item, a €49 subtotal and a badge that still shows zero](docs/portfolio/Playwright-Details.png)

| Action in the demo | Expected result | Faulty counter |
| --- | --- | --- |
| Start with an empty cart | 0 items, €0 | 0 |
| Add one daypack | 1 item, €49 | 0 |
| Add another daypack | 2 items, €98 | 1 |

## Run the tests

Install Node.js LTS and npm. From the repository root, install the locked dependencies and run just the store tests in Chromium.

```sh
npm ci
npx playwright install chromium
npx playwright test tests/login.spec.ts tests/inventory.spec.ts --project=chromium
```

To run the full suite, including the API examples, install all three configured browsers and open the HTML report after the run.

```sh
npx playwright install
npx playwright test
npx playwright show-report
```

The [configuration](playwright.config.ts) targets Chromium, Firefox and WebKit. The [GitHub Actions workflow](.github/workflows/playwright.yml) also saves the HTML report as a build artifact. The tests use public demo sites and require network access.
