# SIWES Portfolio — Project Completion and Evidence Status

**Project:** React portfolio website  
**Active entry point:** `src/main.jsx` → `src/App.jsx`  
**Review date:** 16 December 2026

This report separates source changes and automated checks that were actually executed from checks that still require a working browser/dependency environment or developer action.

| Area | Evidence in project | Status |
|---|---|---|
| React/Vite foundation | `package.json`, `vite.config.js`, `src/main.jsx`, `src/App.jsx` | Implemented in source. Production build not verified in this environment. |
| Reusable components | `src/components/` includes Button, Feedback, Hero, Input, Navbar, PageHeader, ProjectCard, RepositoryCard, and Stats | Present; not every component file is mounted by the active app. |
| State and data flow | Project filtering, derived filtered list, reducer-managed contact form | Implemented in active source. Contact reducer/validation logic has seven passing Node tests. |
| API and asynchronous UI | GitHub repository fetch with loading/success/empty/error/retry and abort cleanup | Implemented in source; live behaviour depends on network and GitHub API availability. |
| AI-assisted workflow | `docs/week5-ai-workflow.md` | Documentation present; personal reflections/checklist items must be completed by the student. |
| Accessibility | `docs/accessibility/`, dialog and mobile-menu focus management, labelled inputs, field error live regions | Source improvements present. Browser/screen-reader checks remain. |
| Testing/debugging | `tests/contactForm.test.js`, `docs/testing/week9-testing-review.md` | Seven unit tests executed successfully using Node's built-in test runner. No React DOM/browser integration tests. |
| Performance | `docs/performance/performance-report.md`, WebP assets, lazy images, modal code splitting | Asset size and source changes verified. Fresh Lighthouse/Core Web Vitals not measured. |
| Presentation | `docs/presentation/siwes-final-presentation.md` | Presentation outline, demo order, technical explanations, likely questions and checklist prepared. |

## Commands actually executed in this environment

| Command | Result |
|---|---|
| `npm test` | **Passed** — 7 tests passed, 0 failed. |
| `node --check src/utils/contactForm.js` | **Passed** — module syntax check. |
| `node --check tests/contactForm.test.js` | **Passed** — test file syntax check. |
| `npm ci --no-audit --no-fund` | **Could not complete** — registry fetch timed out. |
| `npm run build` | **Could not run** — `vite: not found` because dependencies are not installed. |
| `npm run lint` | **Could not run** — `eslint: not found` because dependencies are not installed. |

## Known project limitations

- The active application is a single-page portfolio. Files under `src/pages/` are not mounted by the current entry point and should not be presented as active routes.
- The contact form depends on Web3Forms and an access key embedded in the client application. This key is public to visitors; review the provider's intended client-side usage and abuse controls before relying on it in production.
- The project uses the Tailwind Play CDN in `index.html`; a build-time Tailwind setup is preferable for a hardened production pipeline, but was not introduced in this bounded SIWES pass.
- The repository feed depends on GitHub's public API and can be affected by rate limits or connectivity.
- The supplied archive did not include valid Week 10 before/after Lighthouse performance results or Core Web Vitals measurements.
- The Node test suite covers contact validation and reducer transitions only. It does not replace browser tests, React component tests, or screen-reader verification.

## Before the project can be called fully verified

1. On a network-enabled machine, run `npm ci`, `npm test`, `npm run lint`, and `npm run build`.
2. Deploy the resulting build and confirm the live Vercel URL.
3. Run a fresh Lighthouse audit under documented conditions and record Performance, Accessibility, LCP, CLS, and any available INP field (lab Lighthouse may report a proxy such as TBT rather than field INP).
4. Complete browser keyboard, responsive, dark-mode, contact submission, and screen-reader checks.
5. Ensure the GitHub repository link is current and that the supervisor can access the deliverables.
6. Ensure logbook activities, dates, and signatures reflect the student's actual work.

## Submission status

The source improvements, documentation, presentation notes, and seven automated logic tests are packaged. **The project is not certified as fully production-ready yet** because the production build/lint and fresh browser performance/accessibility checks could not be completed in this environment.
