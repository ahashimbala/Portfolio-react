# AI-Assisted Accessibility Review

**Review date:** 10 December 2026  
**Review basis:** Active application source and supplied Week 8 baseline evidence. AI findings were checked against the actual JSX, component code, and configured colour values before implementation.

## Review approach

The review was deliberately separate from the Lighthouse baseline. It inspected the active application mounted by `src/main.jsx`, rather than assuming that every component/page file in the repository is rendered. Recommendations were accepted only when a concrete source issue could be identified and the change could be made without redesigning the portfolio.

## Genuine issues missed by earlier checks

### 1. Mobile navigation did not manage focus like a modal overlay

**Evidence in the prior source:** the mobile menu was conditionally rendered as a full-screen overlay with an `aside`, a close button, and navigation links. The existing Escape handler could close it, but no focus was moved into the panel, no Tab/Shift+Tab containment existed, and focus was not restored to the menu trigger.

**Why earlier checks could miss it:** a quick visual check or a general check that links are keyboard reachable does not prove that keyboard focus stays inside an overlay while it is open. The issue requires testing the open-menu state and focus sequence.

**Decision:** accepted and implemented. The menu now has dialog semantics and a labelled navigation landmark; focus moves to Close, Tab navigation is contained, outside focus is redirected into the menu, Escape continues to close it, and focus is restored to the trigger. The new behaviour still requires manual browser verification.

### 2. Low-contrast small project status labels

**Evidence:** the active project cards used Tailwind `emerald-600` and `amber-600` for small `LIVE` / `IN DEVELOPMENT` labels on light cards. Source-level contrast calculations put these combinations at approximately 3.77:1 and 3.19:1, below the 4.5:1 normal-text target.

**Why earlier checks could miss it:** the developer-reported Lighthouse score was 100, but it is a snapshot of automated rules and may not surface every small-text/theme combination, particularly where the rendered page state differs.

**Decision:** accepted. Light-theme status colours were darkened and dark-theme status colours lightened. The new values pass the targeted calculations in `accessibility-results.md`; a rendered browser audit is still required.

### 3. Project-card button contained block-level descendants

**Evidence:** the card was a native `<button>` containing `div`, `h3`, and `p` descendants. The button content model is phrasing content; this structure is invalid and can lead to inconsistent parsing/accessibility-tree behaviour.

**Why earlier checks could miss it:** visual and keyboard activation can work even when the HTML content model is invalid.

**Decision:** accepted. The content now uses styled spans inside the native button. The project image is decorative because the project title is already exposed as the button's text name.

### 4. Hero heading order started at `h3`

**Evidence:** the greeting appeared as an `h3` before the hero's `h1`.

**Why earlier checks could miss it:** the visual hierarchy looked acceptable, but heading navigation would encounter a level-three heading before the page's main heading.

**Decision:** accepted. The greeting is now a paragraph and the hero title remains the `h1`.

## Recommendations deliberately not implemented

| Recommendation | Decision | Reason |
|---|---|---|
| Add `role="button"` to every clickable project card | Rejected | The cards are already native `<button>` elements. A redundant role adds no semantics. |
| Add `aria-label` to every link and button | Rejected | Most controls already have visible, meaningful text. Redundant labels can override or duplicate useful names. The icon-only close and theme controls already have explicit accessible names. |
| Add a second form-wide live error summary in addition to each field's error live region | Rejected | It could duplicate announcements. The active `Input` already connects each error with `aria-describedby` and exposes the existing error paragraph as a polite atomic live region. |
| Replace the existing modal implementation with a third-party dialog package | Rejected | The existing modal already contains the required focus behaviour and had passed the developer's manual tests. Replacing it would add dependency and regression risk without a demonstrated need. |
| Add ARIA roles to native `<main>`, `<header>`, `<nav>`, and `<footer>` landmarks | Rejected | Native elements already expose the appropriate landmark semantics. The primary and mobile navigation landmarks receive names because that distinction is useful. |

## Implemented recommendations

- Mobile menu focus entry, containment, outside-focus guard, Escape close integration, and focus restoration.
- Explicit focus-visible outlines on active contact fields.
- Valid phrasing-content structure inside project card buttons.
- Corrected hero heading order.
- Targeted light/dark status-label contrast adjustment.
- Decorative SVG arrows hidden from assistive technology and redundant project images given empty alt text.
- Existing contact error announcement and modal behaviour preserved.

## Human verification still required

- Test the newly updated mobile menu with keyboard in a real browser, including focus restoration.
- Test the project/service dialogs again after the final source changes.
- Verify contact error announcements with a real screen reader; do not infer announcement success from the presence of ARIA attributes alone.
- Run browser-based axe and Lighthouse audits once the application builds.
- Verify the focus outline and colour contrast on actual rendered light/dark pages.
- Test 200% and 400% zoom and narrow viewport reflow.

## AI review conclusion

The earlier 100 Lighthouse score and developer keyboard checks were useful evidence, but did not prove that all interactive states were accessible. This review identified and fixed several concrete source issues that were not covered by the initial checks. Because the build, fresh automated scan, and new manual tests remain blocked or outstanding, this is a documented partial verification rather than a claim of full WCAG conformance.
