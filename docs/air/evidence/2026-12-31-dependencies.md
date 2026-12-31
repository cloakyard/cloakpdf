# CloakPDF dependency verification · 2026-12-31

## Dependencies and project skills

The frozen pnpm install, Vite+ checks and TypeScript checks passed. The production build, Worker dry run, Knip, Air 1.11.5 contract and portability checks passed. The package audit reported zero known vulnerabilities. The family check verified the installed skills, locked revisions and Claude Code links. The updated animation skills are `emil-design-eng` and `improve-animations`.

## Landing and recovery

The local production preview passed 120 home layouts and 72 secondary layouts in Chrome, including privacy, render recovery and missing pages. The matrix covered 30 widths from 320 to 1920 pixels, light and dark appearances, and two text sizes. Screenshots were reviewed at 390, 1280 and 1440 pixels. Chrome and WebKit passed the menu and script-free recovery checks. These are browser simulations. Physical device testing remains separate.

## Feature checks

All 494 unit tests passed. The 26 smoke scripts ran in groups against the production Worker and the local development server for source-dependent fixtures. They exercised standalone tools, editor navigation, touch selection, OCR, page organization, QR decoding after rotation, redaction and real PDF downloads. The tests now use the current poster and button labels and check disabled state on the button itself. The artwork suite passed 68 layouts and the PWA update suite passed 44 layouts including real worker transitions.
