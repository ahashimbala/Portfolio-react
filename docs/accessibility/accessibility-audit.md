# Accessibility Audit — React Portfolio

**Review date:** 10 December 2026  
**Application entry point:** `src/main.jsx` → `src/App.jsx`  
**Scope:** Active single-page portfolio application. The separate page components under `src/pages/` are not mounted by the current `src/main.jsx` entry point and were not treated as active routes for this audit.

## Project overview

The active application is a React 19 single-page portfolio built with Vite and Tailwind utility classes. Its main interactions are the responsive navigation menu, dark-mode toggle, project category filters, project detail dialogs, service detail dialogs, GitHub repository feed, and contact form.

## Audit scope and methods

Reviewed the active render tree and relevant styles in:

- `src/main.jsx`, `src/App.jsx`, `src/App.css`, and `src/index.css`
- `src/components/Input/Input.jsx` and `Input.css`
- Active repository-card component and the project/service dialog implementation in `src/App.jsx`
- `index.html` for document language, title, viewport, and root mount point

The supplied project ZIP did not contain a `.git` directory, so a native `git diff` / `git status` was unavailable. The source comparison was made against the immediately preceding `portfolio_modal_accessibility.zip` snapshot; the resulting source diff was limited to `src/App.jsx` for this review. The existing `Input` live-region change from the prior iteration was retained.

Methods used:

- Static source review of active components, semantics, labels, IDs, focus logic, live regions, image alternatives, and responsive utility classes.
- Targeted source-level colour-contrast calculations for selected small status labels using the Tailwind default palette and the project's configured custom colours. This is a spot check, not a complete page-wide contrast audit.
- Review of the developer-reported Lighthouse and manual keyboard results supplied for the 7 December 2026 baseline.
- Build/lint commands attempted on 10 December 2026; see `accessibility-results.md`.

No browser-based accessibility engine, axe-core scan, screen reader, or new Lighthouse run was available in this execution because dependency installation could not complete. Therefore, this document does not claim a new automated accessibility pass.

## Initial Lighthouse baseline (developer-reported)

The developer reports a successful **desktop Lighthouse 13.5.0 accessibility audit on 7 December 2026** with Chrome 157:

- Accessibility score: **100**
- Passed audits: **20**
- Not applicable: **43**
- Manual checks recommended: **10**

The earlier attempt that ended with `NO_FCP` is excluded because it did not produce a valid audit. These figures are historical baseline evidence supplied by the developer; they were not independently re-run in this review.

## Findings and changes

| Area | Finding | Action / status |
|---|---|---|
| Contact labels and errors | Active form uses associated labels, `aria-invalid`, and `aria-describedby`. The shared `Input` component already adds `aria-live="polite"` and `aria-atomic="true"` to the existing error paragraph. | Preserved. No duplicate form-level error summary or extra live region was added. Screen-reader announcement timing remains unverified. |
| Project/service dialogs | Existing dialog has `role="dialog"`, `aria-modal`, a labelled heading, initial focus, Tab wrapping, outside-focus containment, Escape close, and focus restoration. | Preserved. Developer reports the modal keyboard tests passed before this review. |
| Mobile navigation | Overlay previously opened without moving focus into the panel, containing Tab navigation, or restoring focus to the trigger. | Fixed in `src/App.jsx`: focus moves to Close, Tab/Shift+Tab are contained, outside focus is redirected, Escape closes through the existing handler, and focus returns to the trigger. Added dialog semantics and expanded/control relationships. This new change still needs browser testing. |
| Contact field focus | Custom control classes included `outline-none`, while the visible focus treatment relied mainly on a border-colour change. | Added explicit `focus-visible` outline utility classes to the three active contact controls. Browser visual verification remains outstanding. |
| Project card semantics | A native `<button>` contained block-level `div`, `h3`, and `p` descendants, which do not fit the button's phrasing-content model. | Replaced the nested block elements with styled spans and made the card image decorative (`alt=""`); the visible project title supplies the button's accessible name. |
| Heading hierarchy | The greeting was an `h3` before the page's `h1`, creating a confusing heading sequence. | Changed the greeting to a paragraph; the hero title remains the page's `h1`. |
| Small status text contrast | The light-theme `emerald-600` and `amber-600` status text colours used on light cards are below the 4.5:1 normal-text target (approximately 3.77:1 and 3.19:1 respectively). | Changed status text to darker light-theme colours and lighter dark-theme colours. Spot-check ratios for the replacement palette are recorded in `accessibility-results.md`. |
| Images | Profile and content images have descriptive alternatives. Project card images are redundant with the visible project title in the same button. | Kept meaningful alternatives for content images; changed project-card image alt to empty so it is not announced redundantly. Decorative arrow SVGs are hidden from assistive technology. |
| Native controls | Navigation links, filter buttons, project buttons, service buttons, form controls, and submit button use native HTML elements. | Preserved native semantics; no redundant `role="button"` or label attributes were added. |

## Semantic structure review

- Document language is declared as English in `index.html`.
- The active application has a page-level `<header>`, a labelled primary `<nav>`, one `<main>`, content sections with headings, and a `<footer>`.
- The hero now starts with the page-level `h1`; section titles use `h2`; content subheadings use lower levels.
- The mobile menu is exposed as a modal dialog with a labelled navigation landmark while open.
- Project cards remain native buttons; links inside dialogs remain native links.
- `aria-live` is limited to changing information: contact field errors, project result count, submission feedback, and repository loading/status feedback.

## Remaining limitations and risks

1. The new mobile-menu focus behaviour has not yet been manually tested in a browser.
2. No real screen reader was run. The contact error live region may be announced differently across browser/screen-reader combinations, particularly because each error paragraph is conditionally rendered when an error exists.
3. The 7 December Lighthouse score is not a guarantee of WCAG conformance and does not replace manual checks.
4. The contrast review was targeted, not exhaustive. All text/background combinations, hover states, focus rings, and dark/light variants still need a browser-based contrast audit.
5. Zoom/reflow at 200% and 400%, small viewport behaviour, reduced-motion preferences, and mobile touch target sizes were not independently verified in this run.
6. Build and lint could not run because `npm ci` could not retrieve packages from the npm registry in this environment. See the results file.

## Overall assessment

The project has meaningful accessibility work already in place and a strong developer-reported Lighthouse baseline. This review made narrowly scoped fixes to the active mobile navigation, focus visibility, project-card markup, heading order, and small status-text contrast. The Week 8 package is **partially verified**, not a declaration that the site is fully accessible. Complete the outstanding browser, automated, and screen-reader checks before making a full conformance claim.


## Final contact error announcement refinement (16 December 2026)

The `Input` component retains `aria-invalid` and `aria-describedby` and now renders a persistent `aria-live="polite"` / `aria-atomic="true"` error region. When there is no error the region is visually hidden; when an error exists it uses the existing visible error styling. This avoids relying on mounting a live region at the same moment its first message appears. A screen-reader test is still required before claiming the announcement is verified.
