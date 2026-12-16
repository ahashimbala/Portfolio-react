# SIWES Final Presentation — React Portfolio Project

## Project overview

The project is a responsive, single-page personal portfolio built with React and Vite. It presents profile information, services, selected projects, recent public GitHub repositories, and a contact form. The active entry point is `src/main.jsx`, which mounts `src/App.jsx`.

## Suggested presentation flow (5–7 minutes)

### 1. Introduction

"During my SIWES training, I developed and improved a React portfolio application. I used the project to practise component-based development, state management, API integration, accessibility, testing, and frontend performance." 

### 2. Demonstrate the application

1. Open the live portfolio and show the responsive navigation.
2. Switch between light and dark themes.
3. Show the About and Services sections.
4. Demonstrate project category filtering and opening a project detail dialog.
5. Show the GitHub repository section and explain its loading/error/retry handling.
6. Demonstrate contact form validation without submitting test or fabricated contact details.

### 3. Explain the implementation

- React components divide the interface into reusable pieces.
- `useState` manages view state such as theme, menu, selected project, and filters.
- `useMemo` derives the filtered project list from the selected category.
- `useReducer` manages contact field values, validation errors, and submission status. The reducer and validation functions are in `src/utils/contactForm.js`.
- `useEffect` handles browser-side effects and the GitHub request lifecycle.
- `useCallback` keeps the repository-fetch function stable for its effect dependency.
- `AbortController` cancels the GitHub request when the app unmounts.

### 4. Explain accessibility work

- Used semantic page landmarks and labelled navigation.
- Added keyboard focus management to the mobile navigation and project/service dialogs.
- Kept contact labels associated with fields and connected validation messages using `aria-describedby` and `aria-invalid`.
- Added persistent polite live regions for field errors.
- Explain that the reported Lighthouse accessibility score of 100 was a desktop baseline from 7 December 2026, not proof of complete WCAG conformance. Further screen-reader and browser verification remains necessary.

### 5. Explain testing and performance work

- `npm test` runs seven Node.js tests for contact validation and reducer transitions.
- Eight active image assets were converted to WebP. Their combined file size decreased from 5,911,579 bytes to 318,864 bytes (approximately 94.6% smaller). This is a file-size comparison, not a measured page-speed improvement.
- Below-the-fold images use lazy loading and dimensions; the hero image is prioritised.
- Project/service modal code is loaded on demand.
- Fresh Lighthouse performance and Core Web Vitals measurements must be run on the deployed final build before claiming a measured improvement.

### 6. Close

"This project helped me move beyond building a page that looks correct. I also worked on managing state, handling asynchronous data, validating user input, improving keyboard accessibility, writing automated tests for application logic, and reducing asset sizes. I understand that production readiness also requires repeatable builds, browser testing, and real-world performance measurements."

## Likely supervisor questions

**Why did you use React?**

React supports reusable UI components and state-driven rendering, which helped organise the portfolio and manage interactive sections.

**What is the difference between state and props?**

State is data managed by a component that can change over time. Props are values passed from a parent component to a child component.

**Why use `useReducer` for the contact form?**

The form has related state values—field values, validation errors, and submission status. A reducer centralises the transitions between those states.

**What does `useMemo` do in this project?**

It memoises the filtered project list so the filtering calculation is only recomputed when the selected category changes.

**How does the GitHub section handle failure?**

It checks the HTTP response, handles unexpected data, shows an error state, offers retry, and aborts an in-flight request when the component unmounts.

**What does lazy loading achieve?**

It defers loading non-critical images or code until needed, which can reduce initial work. The actual effect on user experience should be checked with browser measurements.

**What is LCP?**

Largest Contentful Paint measures when the largest visible content element is rendered. It is one of the Core Web Vitals.

**What is CLS?**

Cumulative Layout Shift measures unexpected visual movement during a page's lifetime. Reserving image dimensions helps reduce image-related shifts.

**What does a Lighthouse score of 100 mean?**

It means that run passed the automated checks contributing to that category score. It does not establish that every accessibility or performance issue has been found.

**What is still outstanding?**

The final production build and lint need to be run in a working dependency environment. Fresh deployed Lighthouse performance measurements, Core Web Vitals, and screen-reader/browser regression checks also remain to be completed.

## Demo-day checklist

- [ ] Confirm the deployed URL opens on the presentation device.
- [ ] Confirm GitHub API and contact form network dependencies are available, or explain their dependency on external services.
- [ ] Test mobile menu and modal keyboard interactions once more.
- [ ] Run `npm test` and retain the output.
- [ ] Run `npm ci`, `npm run lint`, and `npm run build` on a network-enabled machine.
- [ ] Do not present unmeasured Lighthouse performance scores or unperformed tests as completed.
- [ ] Be ready to explain one reducer action, one API state, one accessibility change, and one performance optimisation.
