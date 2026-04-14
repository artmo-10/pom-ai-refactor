# pom-ai-refactor

A real-world example of using AI (Claude Sonnet 4.6) to refactor a legacy Playwright test suite into a clean, maintainable **Page Object Model** architecture — without changing what is being tested.

---

## What This Project Demonstrates

This project takes a single legacy test file full of hardcoded selectors, raw URLs, inline credentials, and `waitForTimeout` calls, and transforms it into a properly structured Playwright + TypeScript project. The refactoring was driven entirely through AI prompts, documented step by step.

The app under test is the [Heroku Internet App](https://the-internet.herokuapp.com) — a public sandbox for practicing UI automation.

---

## Project Structure

```
pom-ai-refactor/
├── tests/
│   ├── legacy/
│   │   └── legacy.spec.ts              # Original spaghetti test file (untouched)
│   └── refactored/
│       ├── refactored.spec.ts          # Refactored test file using POM
│       └── pages/
│           ├── LoginPage.ts
│           ├── SecureAreaPage.ts
│           ├── HomePage.ts
│           ├── AddRemoveElementsPage.ts
│           ├── ForgotPasswordPage.ts
│           ├── DropdownPage.ts
│           └── CheckboxesPage.ts
├── playwright.config.ts
├── prompts.md                          # Full AI prompt history and documentation
├── package.json
└── README.md
```

---

## Test Scenarios

All four original test scenarios are preserved exactly — only the implementation changed.

| ID  | Scenario | Pages Involved |
|-----|----------|----------------|
| TC1 | Full login → logout → login again flow | Login, Secure Area |
| TC2 | Login with invalid credentials, then valid credentials | Login |
| TC3 | Add and remove elements multiple times | Home, Add/Remove Elements |
| TC4 | Forgot password + Dropdown selection + Checkbox interaction | Home, Forgot Password, Dropdown, Checkboxes |

---

## Pages Covered (Page Object Classes)

| Class | File | Responsibility |
|-------|------|----------------|
| `LoginPage` | `pages/LoginPage.ts` | Fill credentials, submit login, read flash messages |
| `SecureAreaPage` | `pages/SecureAreaPage.ts` | Click logout, read flash messages |
| `HomePage` | `pages/HomePage.ts` | Navigate to any sub-page via links |
| `AddRemoveElementsPage` | `pages/AddRemoveElementsPage.ts` | Add/delete elements, count them |
| `ForgotPasswordPage` | `pages/ForgotPasswordPage.ts` | Fill email, submit form, read page heading |
| `DropdownPage` | `pages/DropdownPage.ts` | Select options, read selected value |
| `CheckboxesPage` | `pages/CheckboxesPage.ts` | Click, check, uncheck, read state of checkboxes |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
npx playwright install
```

### Run the refactored tests

```bash
npx playwright test tests/refactored/refactored.spec.ts
```

### Run the legacy tests (for comparison)

```bash
npx playwright test tests/legacy/legacy.spec.ts
```

### Run all tests

```bash
npx playwright test
```

### View the HTML report

```bash
npx playwright show-report
```

---

## Key Improvements Over the Legacy File

### Selectors
Legacy tests used fragile, generic CSS selectors like `input[type="text"]`, `button[onclick="addElement()"]`, and bare `h1`. Page Objects use `getByRole()` and `getByLabel()` where semantic HTML allows it, falling back to stable ID selectors (`page.locator('#email')`) only when no accessible label exists.

### URLs
The base URL `https://the-internet.herokuapp.com` appeared hardcoded in every `page.goto()` call. It is now set once in `playwright.config.ts` as `baseURL`, and all Page Objects use relative paths like `/login`.

### Credentials and test data
`tomsmith`, `SuperSecretPassword!`, and `test@test.com` were scattered inline across tests. They are now named constants at the top of the test file.

### Waiting strategy
All `waitForTimeout(2000)` calls have been removed. Playwright's built-in auto-waiting handles locator resolution, controlled by `actionTimeout` and `navigationTimeout` in the config.

### Separation of concerns
No assertions exist inside Page Object classes — they return raw values (`string | null`, `boolean`, `number`) and leave all `expect()` calls to the test file.

---

## Configuration Highlights (`playwright.config.ts`)

```typescript
use: {
  baseURL: 'https://the-internet.herokuapp.com', // shared base, no duplication
  actionTimeout:     10_000,                      // replaces waitForTimeout
  navigationTimeout: 15_000,
  trace:      'on-first-retry',                   // debug traces on failure
  screenshot: 'only-on-failure',
  video:      'on-first-retry',
},
```

CI-specific settings:
- `retries: 1` — one retry guards against transient network flakiness from the external Heroku host
- `workers: 2` — limits parallelism to avoid resource contention on CI runners
- `forbidOnly: true` — fails the build if a `test.only()` was accidentally left in

---

## AI Refactoring Process

This project was refactored in four AI-assisted steps:

1. **Analysis** — The legacy file was analyzed for test behavior, pages visited, hardcoded selectors, URLs, and assertions.
2. **Page Object Generation** — One Page Object class was generated per identified page, following Playwright best practices.
3. **Test File Refactoring** — The test file was rewritten using the new Page Objects, with no selectors or URLs remaining in the spec.
4. **Validation & Fix** — Tests were run, one failure was identified (`getByLabel('Email')` on a page with no semantic label element), diagnosed, and fixed to `page.locator('#email')`.

Full prompt history, responses, and fix explanations are documented in [`prompts.md`](./prompts.md).

---

## License

MIT
