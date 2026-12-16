# Week 9 — Testing, Debugging, and Quality Checks

## Test strategy

The active portfolio uses React 19 and Vite. To add meaningful automated checks without adding a new third-party dependency, the contact-form validation and reducer logic was extracted into `src/utils/contactForm.js` and tested with Node.js's built-in test runner.

Run:

```bash
npm test
```

## Automated test coverage

`tests/contactForm.test.js` currently contains seven tests covering:

1. Empty and whitespace-only names are rejected.
2. Invalid email addresses are rejected and a valid address is accepted.
3. Messages shorter than ten trimmed characters are rejected.
4. Form validation returns field-specific errors.
5. Editing a field updates its value, clears/recalculates its error, and returns submission status to `idle`.
6. The validate action stores errors for all invalid fields.
7. The reset action restores the initial form state.

## Latest execution result

Executed in the project environment on 16 December 2026:

```text
npm test
7 tests passed
0 tests failed
```

This test suite verifies pure validation and reducer logic. It does not test React rendering, browser events, the Web3Forms network request, screen-reader output, or the full contact-form integration.

## Existing application quality mechanisms

- ESLint is configured in `eslint.config.js`.
- Vite provides the production build command.
- The GitHub repository section handles loading, success, empty, error, retry, and abort-on-unmount states.
- The contact form has controlled inputs, reducer-managed validation, and submission status.

## Manual regression checklist — execute in a browser

- [ ] Project category filters and show-more/show-less behaviour.
- [ ] Contact form: empty fields, invalid email, short message, valid submission, and network failure.
- [ ] GitHub API loading, successful response, empty response, rate-limit/error, retry, and offline behaviour.
- [ ] Mobile menu open/close, Escape, Tab/Shift+Tab containment, and focus restoration.
- [ ] Project/service modal open, close, Escape, backdrop click, focus containment, and focus restoration.
- [ ] Dark-mode toggle and persistence after refresh.
- [ ] Responsive layout at narrow mobile, tablet, and desktop widths.
- [ ] Confirm contact validation errors are announced by a real screen reader.

These browser checks are not marked as passed by the Node test run. Record actual outcomes, browser/device, and date when performed.

## Outstanding verification

The current execution environment could not complete `npm ci` because a package tarball was not available from the npm registry. Therefore Vite build and ESLint execution remain unverified in this environment. Run `npm ci`, `npm run lint`, and `npm run build` on a network-enabled machine before final deployment.
