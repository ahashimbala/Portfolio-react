# Accessibility and Verification Results

**Review date:** 10 December 2026

## Results summary

| Check | Result | Date / details |
|---|---|---|
| Lighthouse desktop accessibility | **100/100 — developer-reported baseline** | 7 Dec 2026; Lighthouse 13.5.0; Chrome 157; 20 passed, 43 not applicable, 10 manual checks recommended. Not rerun in this review. |
| Initial Lighthouse attempt | Invalid / excluded | `NO_FCP`; no valid result. |
| `npm ci --no-audit --no-fund` | **Failed / timed out** | 10 Dec 2026; npm registry requests failed with `EAI_AGAIN` DNS resolution errors. Installation did not complete. |
| `npm run build` | **Failed** | 10 Dec 2026; `sh: 1: vite: not found` because dependencies were not installed. |
| `npm run lint` | **Failed** | 10 Dec 2026; `sh: 1: eslint: not found` because dependencies were not installed. |
| axe-core / equivalent | Not run | Not installed; network restriction prevented a no-dependency setup. No new package was added. |
| New Lighthouse audit | Not run | Production build could not be created; therefore there is no new Lighthouse score. |
| Browser / screen-reader checks | Not run during this review | Existing developer-reported checks are listed separately in `keyboard-testing.md`. |

## Exact commands executed

```bash
npm ci --no-audit --no-fund
npm run build
npm run lint
```

The `npm ci` attempt timed out while the npm log showed repeated registry fetch failures such as `EAI_AGAIN` for package tarballs. The subsequent build and lint commands were executed and both exited with code 127 because the Vite and ESLint executables were unavailable. These are recorded as failures, not passes.

## Lighthouse baseline (not rerun)

The developer supplied this successful desktop result from 7 December 2026:

- Lighthouse version: 13.5.0
- Chrome version: 157
- Accessibility score: 100
- Passed audits: 20
- Not applicable: 43
- Manual checks recommended: 10

The `NO_FCP` attempt is not counted. There is no comparable post-change Lighthouse result, so no before/after score delta is claimed.

## Targeted colour calculations

The following spot checks use the configured Tailwind/default palette values and WCAG relative-luminance contrast ratio. These calculations do not replace testing rendered colours, opacity, overlays, hover states, and all theme combinations in a browser.

| Text / background | Approx. contrast | Assessment |
|---|---:|---|
| Previous `emerald-600` `#059669` on white `#FFFFFF` | 3.77:1 | Below 4.5:1 for normal-size text. |
| Previous `amber-600` `#D97706` on white `#FFFFFF` | 3.19:1 | Below 4.5:1 for normal-size text. |
| Replacement `emerald-700` `#047857` on white `#FFFFFF` | 5.48:1 | Meets 4.5:1 for normal-size text. |
| Replacement configured `amber-800` `#6E553D` on white `#FFFFFF` | 6.93:1 | Meets 4.5:1 for normal-size text. |
| Replacement `emerald-400` `#34D399` on dark card `#111110` | 9.83:1 | Meets 4.5:1 for normal-size text. |
| Replacement configured `amber-400` `#C5A88A` on dark card `#111110` | 8.40:1 | Meets 4.5:1 for normal-size text. |

## Before-and-after record

No new Lighthouse or axe result could be obtained, so there is no numerical before/after accessibility score comparison. The verifiable source changes are:

- Added keyboard focus management to the mobile navigation overlay.
- Added explicit focus-visible outlines to the three active contact controls.
- Corrected the project card button's child markup to use phrasing elements.
- Changed the hero greeting from an out-of-order `h3` to a paragraph.
- Darkened/lightened project status text for better contrast in light/dark themes.
- Kept the existing contact error live region and existing modal focus implementation.

## Outstanding failures and required reruns

1. Restore network access or use an environment with dependencies available, then run `npm ci`, `npm run build`, and `npm run lint` again.
2. Run a browser-based axe scan and a fresh Lighthouse accessibility audit against the built app.
3. Manually test the new mobile-menu focus behaviour and contact focus outline in desktop and mobile layouts.
4. Test the live-region error announcements with at least one real screen reader.
5. Complete zoom/reflow and full theme/contrast checks.


## Contact field error announcement update (16 December 2026)

The active `Input` component now keeps the polite atomic error live-region element mounted, even when it is empty, and associates it with the control through `aria-describedby`. This is intended to provide a stable live region before validation text is inserted. The change is present in source; announcement behaviour still requires testing with a real screen reader. The seven Node tests cover validation/reducer logic only and do not test assistive-technology output.
