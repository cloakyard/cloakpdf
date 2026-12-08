# CloakPDF web menu verification · 9 December 2026

The Air 1.9.1 production build passed the local web navigation checks. The compact Menu expands and fades over 180ms and collapses over 160ms. Selecting **Editor** closes it before scrolling. The full-width navigation remains inline.

- Chrome and WebKit showed intermediate heights on entry and exit, reversed on rapid activation and settled immediately with reduced motion. The first link accepted keyboard focus, Escape returned to Menu and the closing links stayed out of the tab order.
- The home, privacy and recovery layouts were checked in light and dark across phone portrait, phone landscape, tablet, laptop and desktop. Checks included enlarged text, focus and link geometry. The prerendered privacy page retained native disclosure control with JavaScript disabled.
- Additional coverage included editor Actions and Export.
- More actions was checked at 390×844, 844×390 and 768×1024 with touch, keyboard, focus return and a live reduced-motion change in both engines and themes. The existing sheet animation passed.

## Limits

Browser emulation covered navigation and the named surfaces. Physical devices, assistive technology, unrelated tool states, native applications and the live deployment were outside this check.
