# CloakPDF · Air 1.11.0 · 13 December 2026

The mobile menu gives a link an immediate neutral fill on press. Its release takes 120ms and leaves the hit area still. Reduced motion and forced colours skip the transition. Chromium checks covered disclosure reversal, keyboard focus, Escape and section navigation.

The landing, privacy and missing-page layouts and the editor reserve the top and side insets once. Fixed skip links account for the cutout on focus. The bottom bar owns its home-indicator clearance.

The Chromium cutout check used 390 × 844 and 667 × 375, light and dark. It measured header edges, skip links and the outermost shortcuts with left and right cutouts. At both 16px and 32px root text, the buttons stayed at least 44px square, labels stayed readable and the home indicator cleared all targets.

All 491 unit tests passed. The navigation suite passed 176 layouts and 176 tool selections, including history and focus checks. It exercised apply and undo, mobile search, keyboard shortcuts, touch zoom and long filenames.

Checked 31 direct web dependencies against published versions. The package audit reported zero known vulnerabilities. The build, Knip and Air portability checks passed.

The browser runs used Chromium on Linux. Physical cutouts, virtual keyboards, screen readers and WebKit remain unverified. See the [previous UI review](2026-12-13-ui.md) for the broader workflow coverage. This pass did not repeat every tool, export, model download or failure path. No live deployments or native builds were performed.
