# Portfolio React Recreation

A React portfolio built with Vite. The active application is mounted from `src/main.jsx` and rendered by `src/App.jsx`.

## Stack
- React 19
- Vite
- React Router (installed; the current active portfolio is a single-page experience)
- Tailwind CSS CDN configuration
- React Hooks: `useState`, `useEffect`, `useMemo`, `useReducer`, `useCallback`, and `useRef`

## Run locally
```bash
npm ci
npm run dev
```

## Quality commands
```bash
npm run lint
npm run build
```

The project includes a dependency-free Node.js test suite for contact-form validation and reducer state transitions. Run it with `npm test`. React component/browser integration tests and manual browser checks are documented separately in `docs/testing/week9-testing-review.md`.

## Curriculum evidence
- **Weeks 1–2:** React/Vite foundation, portfolio recreation, responsive layout, styling, and asset integration.
- **Week 3:** Project category filtering uses state; filtered project lists and counts are derived. The contact form is controlled and uses a reducer to manage field values, validation errors, and submission status.
- **Week 4:** The GitHub repository section fetches public repository data and handles loading, success, empty, error, and retry states. An `AbortController` cancels the request when the component unmounts.
- **Week 5:** See `docs/week5-ai-workflow.md` for prompt comparison, AI review notes, and verification guidance.
- **Week 8:** See `docs/accessibility/` for the accessibility audit, keyboard notes, results, and AI review. Some screen-reader and browser checks remain outstanding.
- **Week 9:** Run `npm test` for seven automated tests of contact validation and reducer transitions. See `docs/testing/week9-testing-review.md` for coverage limits and browser regression checks.
- **Week 10:** See `docs/performance/performance-report.md` for image optimisation, lazy loading, modal code splitting, and outstanding Core Web Vitals measurement.
- **Overall status:** See `docs/project-completion-status.md` for what is evidenced and what still needs verification.

## Project design
The portfolio sections remain in their existing order: Hero, About, Services, Projects, Contact, and Footer. Original PNG source images remain in `public/images`; the active app uses optimised WebP copies.

## SIWES presentation preparation

See `docs/presentation/siwes-final-presentation.md` for a short project walkthrough, demo sequence, and likely questions.
