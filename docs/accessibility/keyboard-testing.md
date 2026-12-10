# Keyboard Accessibility Testing

**Application under test:** Active single-page portfolio rendered by `src/App.jsx`  
**Review date:** 10 December 2026

## Procedure

Use a desktop browser at a normal viewport and repeat key checks at a narrow/mobile viewport. Do not use a mouse during keyboard-only checks.

1. Reload the page and press `Tab` repeatedly from the browser's page start. Confirm the focus order follows the visual and reading order.
2. Use `Shift+Tab` to move backwards. Confirm focus never becomes invisible.
3. Activate links and buttons with `Enter` or `Space` as appropriate.
4. Open the mobile menu at a narrow viewport. Confirm focus moves to Close, Tab and Shift+Tab remain inside the menu, Escape closes it, and focus returns to the menu trigger.
5. Open each project card and service's Read more action. Confirm focus enters the dialog, cycles within it, Escape closes it, and focus returns to the exact opener.
6. In the contact form, reach every field by keyboard, enter invalid values, submit, and inspect the error text and focus state. Correct each value and confirm its error clears.
7. Test with browser zoom at 200% and 400%, and with a narrow viewport. Check that content remains available without horizontal scrolling or obscured controls.
8. Repeat contact error tests with a screen reader (for example NVDA with Firefox/Chrome or VoiceOver with Safari). Record browser, screen-reader version, and exact announcement behaviour.

## Developer-reported checks completed before this review

The developer reports the following checks as completed:

- Navigation links and buttons are keyboard accessible.
- Visible focus indicators are present.
- Tab order is logical.
- Contact form labels and keyboard interaction work.
- Form validation works.
- Navigation menu and interactive components work.
- Project and service modal implementation was manually tested: initial focus, Tab/Shift+Tab containment, focus containment, Escape close, keyboard-accessible close button, and focus restoration passed.

These are prior developer-reported results, not tests independently repeated during this review.

## Source-level changes made during this review

- Mobile navigation now moves focus to its Close button on open, contains Tab/Shift+Tab within the panel, redirects outside focus back into the panel, and restores focus to its opener on close.
- Contact name, email, and message controls now have explicit `focus-visible` outline utilities.
- Project cards use valid phrasing content inside their native button instead of nested block-level elements.

## Current execution results

| Test | Result | Evidence / note |
|---|---|---|
| Previous primary navigation and general keyboard checks | Developer-reported pass | Supplied Week 8 context; not rerun here. |
| Previous project/service modal keyboard checks | Developer-reported pass | Supplied Week 8 context; modal implementation preserved. |
| Contact labels and keyboard interaction | Developer-reported pass | Supplied Week 8 context; not rerun here. |
| New mobile-menu focus management | Not yet tested in browser | Source change reviewed; manual interaction still required. |
| New contact focus-outline appearance | Not yet tested in browser | Class changes inspected; visual contrast/appearance still requires browser confirmation. |
| Screen-reader announcement of contact errors | Not tested | No screen reader was available in this run. |
| 200%/400% zoom and narrow viewport reflow | Not tested in this run | Must be checked in browser. |

## Practical completion checklist

- [ ] Primary navigation: Tab/Shift+Tab order and Enter activation.
- [ ] Mobile menu: trigger announces expanded state; focus enters menu.
- [ ] Mobile menu: Tab and Shift+Tab cannot leave the open menu.
- [ ] Mobile menu: Escape and Close button dismiss it.
- [ ] Mobile menu: focus returns to the trigger after dismissal.
- [ ] Project dialog: each project card opens with keyboard.
- [ ] Project dialog: focus enters, remains contained, and returns to its card.
- [ ] Service dialog: each Read more button opens with keyboard.
- [ ] Service dialog: focus enters, remains contained, and returns to its button.
- [ ] Both dialogs: Escape closes; close button is reachable and named.
- [ ] Contact: labels are announced with the correct controls.
- [ ] Contact: invalid submission exposes each relevant error.
- [ ] Contact: errors clear after values are corrected.
- [ ] Contact: keyboard focus indicator is clearly visible on every field and button.
- [ ] Screen reader: error text is announced once and not on every keystroke.
- [ ] Zoom/reflow: 200% and 400% zoom and narrow widths do not hide content or controls.
