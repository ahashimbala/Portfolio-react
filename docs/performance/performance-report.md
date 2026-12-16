# Week 10 — Performance, Core Web Vitals, and Production Readiness

**Application:** React portfolio (`src/main.jsx` → `src/App.jsx`)  
**Review date:** 16 December 2026

## Starting measurements

The supplied project archive did not contain a valid Week 10 Lighthouse/PageSpeed performance report or baseline Core Web Vitals values. No starting or final performance scores, LCP, INP, or CLS values are invented here. A fresh audit on the deployed final build is still required.

## Source and asset findings

- Eight active raster assets were large PNG files.
- The Google Fonts stylesheet was duplicated between the HTML and CSS in the earlier project version; the active CSS no longer has a second font import.
- Project and service details are conditionally displayed and can be deferred until requested.
- The app is a single-page experience; `src/pages/` files are not active routes.

## Optimisations present in the supplied completed source

1. Eight active portfolio assets have WebP versions, and the active app references them.
2. The combined size of those eight files decreased from 5,911,579 bytes to 318,864 bytes (approximately 94.6% smaller).
3. Below-the-fold images use lazy loading and asynchronous decoding; the hero profile image is prioritised.
4. Active images include intrinsic dimensions to reserve layout space and help reduce image-related layout shifts.
5. Project/service modal details are loaded through `React.lazy` and `Suspense`.
6. The duplicate Google Fonts CSS import was removed.

## Asset size comparison

| Asset | Original PNG | Optimized WebP |
|---|---:|---:|
| logo.png | 209,270 B | 4,868 B |
| logo-dark.png | 417,451 B | 37,862 B |
| profile-img.png | 1,730,888 B | 115,780 B |
| user-picture.png | 1,509,104 B | 63,304 B |
| work-1.png | 589,703 B | 23,244 B |
| work-2.png | 589,676 B | 19,312 B |
| work-3.png | 431,033 B | 32,198 B |
| work-4.png | 434,454 B | 22,296 B |
| **Total** | **5,911,579 B** | **318,864 B** |

This is a comparison of asset file sizes only. It does not prove a 94.6% improvement in page load time or Core Web Vitals.

## Verification status

- WebP assets exist and active source references them: checked.
- Image dimensions and loading attributes: checked in source.
- Modal lazy-loading boundary: implemented in source; confirm in browser Network panel.
- `npm test`: 7 tests passed; these are contact-form logic tests and are not performance tests.
- Production build: not run because Vite dependencies could not be installed in this environment.
- Lighthouse/PageSpeed before-and-after: not measured.
- LCP, INP, CLS: not measured.
- Browser layout-shift and responsive checks: require a live browser session.

## AI recommendation verification

The image optimisation recommendation was verified by comparing the original PNG sizes with the generated WebP sizes. The code-splitting and lazy-loading recommendations were verified at source level only; they still require browser Network-panel and repeat Lighthouse verification. No claim is made that an AI recommendation improved Lighthouse or Core Web Vitals.

## Final production checks

1. Run `npm ci`, `npm test`, `npm run lint`, and `npm run build` on a network-enabled machine.
2. Deploy the successful build and run Lighthouse/PageSpeed with consistent device/network settings.
3. Record the actual LCP and CLS values and identify their causes. Record INP only if field data is available; otherwise explain the lab metric used.
4. Compare before/after reports from comparable conditions.
5. Use DevTools Network to confirm the modal chunk is loaded on demand and below-the-fold images are lazy-loaded.
6. Recheck image appearance, light/dark themes, mobile layouts, and dialogs after the optimisations.
