# AI-Driven Refactor — Prompts Documentation

## Tool Used

Claude Sonnet 4.6 (claude-sonnet-4-6) — via Claude.ai chat interface

---

## Prompt 1 — Analysis

**Prompt:**

> I just created a project that contains a Playwright test file written in TypeScript using a legacy approach (no Page Object Model).
>
> [legacy test file pasted inline]
>
> Analyze this file and tell me:
>
> 1. Check the tests and what they do
> 2. What pages of "The Internet HeroKu App" (https://the-internet.herokuapp.com) are being visited?
> 3. Check every hardcoded selector (CSS, XPath, IDs) found in the file.
> 4. Check every hardcoded URL or path.
> 5. What assertions are being made in each test?
>
> Do not generate any code yet. Just analyze.

**Summary of AI Response:**

- **TC1** was identified as a full login → logout → login round-trip flow.
- **TC2** was identified as a negative login path followed by a positive login path.
- **TC3** was identified as a dynamic DOM test covering add and remove element cycles.
- **TC4** was flagged as a structurally problematic test combining three unrelated features (Forgot Password, Dropdown, Checkboxes) in a single scenario.
- **7 pages** of the Heroku app were identified: Login, Secure Area, Home, Add/Remove Elements, Forgot Password, Dropdown, and Checkboxes.
- **16 hardcoded selectors** were catalogued, with problems highlighted: overly generic selectors (`input[type="text"]`), implementation-coupled selectors (`button[onclick="addElement()"]`), and a fragile `h1` tag used for error detection.
- **All hardcoded URLs and credentials** were listed, including the repeated base URL, `tomsmith`/`SuperSecretPassword!`, and `test@test.com`.
- **Assertions per test** were documented, with issues noted: no URL assertions, no trim handling on flash message text, `waitForTimeout` used instead of proper Playwright waiting strategies, and TC4's assertions spanning three unrelated features.

---

## Prompt 2 — Page Object Generation

**Prompt:**

> Based on the analysis above, generate a TypeScript Page Object Model class for each page identified, using Playwright.
>
> Requirements:
> - Each class must be in its own file (e.g., LoginPage.ts, HomePage.ts)
> - Use Playwright best practices (getByRole, getByLabel when possible, otherwise page.locator())
> - All methods must have clear, descriptive names
> - Assertions should not be added in the pages
>
> Output one code block per file, with the filename as a comment at the top.

**Files Generated:**

- `tests/refactored/pages/LoginPage.ts` — username, password, login button, flash message locators; `login()` convenience method.
- `tests/refactored/pages/SecureAreaPage.ts` — logout button and flash message locators; `clickLogout()` method.
- `tests/refactored/pages/HomePage.ts` — links to all sub-pages; `navigateTo*()` methods for each section.
- `tests/refactored/pages/AddRemoveElementsPage.ts` — add button and added-elements locators; `addElements(count)`, `deleteElementAtIndex(index)`, `getAddedElementsCount()` methods.
- `tests/refactored/pages/ForgotPasswordPage.ts` — email input (`getByLabel('Email')`), submit button, heading locator; `submitForgotPassword()` convenience method.
- `tests/refactored/pages/DropdownPage.ts` — dropdown locator; `selectOptionByValue()`, `selectOptionByLabel()`, `getSelectedValue()` methods.
- `tests/refactored/pages/CheckboxesPage.ts` — checkboxes locator; `clickCheckboxAtIndex()`, `checkCheckboxAtIndex()`, `uncheckCheckboxAtIndex()`, `isCheckboxCheckedAtIndex()`, `getCheckboxCount()` methods.

---

## Prompt 3 — Refactored Test File

**Prompt:**

> Now generate the refactored test file (refactored.spec.ts) using the Page Object classes you just created.
>
> - Import and instantiate the correct Page Object class in each test (Consider the Page objects are located in tests/refactored/pages)
> - Keep the SAME test scenarios and assertions as the legacy file
> - Use Playwright's `test` and `expect` from '@playwright/test'
> - No hardcoded selectors or URLs allowed in this file
> - Everything goes through the Page Object methods
> - Keep test descriptions clear and meaningful
>
> Also provide playwright.config.ts as needed changes to apply.

**Result:**

`tests/refactored/refactored.spec.ts` was produced with all four test cases preserved exactly. Credentials and test data were extracted into named constants at module scope. All selectors and URLs were removed from the test file — navigation goes through `goto()` methods on each Page Object, and all interactions go through named Page Object methods. TC3's double-delete was correctly implemented as two sequential `deleteElementAtIndex(0)` calls to reflect the list shift after each removal.

`playwright.config.ts` was also produced with the following key additions:
- `baseURL: 'https://the-internet.herokuapp.com'` — eliminates all hardcoded base URLs from Page Objects and tests.
- `actionTimeout: 10_000` and `navigationTimeout: 15_000` — replaces all `waitForTimeout(2000)` calls with proper Playwright auto-waiting bounds.
- `retries: 1` on CI — guards against transient flakiness from the external Heroku host.
- `trace`, `screenshot`, and `video` capture configured for failure debugging.
- Three browser projects defined: Chromium, Firefox, and WebKit.

---

## Prompt 4 — Validation & Fix

**Errors encountered:**

TC4 failed with a `TimeoutError` on `locator.fill` after 10 000 ms, pointing to line 21 of `ForgotPasswordPage.ts`:

```
TimeoutError: locator.fill: Timeout 10000ms exceeded.
Call log:
  - waiting for getByLabel('Email')
   at refactored/pages/ForgotPasswordPage.ts:21
```

TC1, TC2, and TC3 all passed. Only TC4 failed.

**Prompt:**

> I ran the refactored tests and got the following errors:
>
> [full terminal output pasted]
>
> The original legacy test behavior was:
>
> [TC4 legacy code pasted]
>
> Please fix the Page Object class and/or the test file to make the assertion pass, without changing what is being tested. Explain what was wrong.

**What was fixed:**

The root cause was that `ForgotPasswordPage.ts` used `page.getByLabel('Email')` to locate the email input. On the actual Heroku Forgot Password page, the visible label is rendered as an `<h2>` heading — not a semantic `<label for="email">` element. Because there is no programmatic label association, `getByLabel()` found no matching element and timed out.

The fix was a single-line change in `ForgotPasswordPage.ts`: replacing `page.getByLabel('Email')` with `page.locator('#email')`, which targets the element directly by its stable `id` attribute — exactly what the legacy `page.fill('#email', ...)` was doing. A comment was added in the constructor to explain the reasoning and prevent the fallback from being mistakenly "corrected" back to `getByLabel` in the future.

The test file `refactored.spec.ts` required no changes.
