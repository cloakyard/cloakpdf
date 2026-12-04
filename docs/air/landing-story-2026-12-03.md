# CloakPDF landing story

4 December 2026 · Local production build · Air 1.8.11

Two documents follow the reader through CloakPDF. An edited report and a signed page emerge from a five-leaf stack beside the real file picker. At **Combine & convert**, they align under one binding. The signed page slips into a translucent sleeve as the reader reaches the privacy chapter.

The finish uses the registered logo as its reference. The printed sheets are opaque, warm paper. The cover and sleeve carry the fine glass texture and blue edge. The frosted sleeve softens the portion of the signed page inside it. Rounded blue rules, a selected line and its two handles, and a single pen stroke distinguish the sample documents.

![CloakPDF’s paper report, open binding and frosted filing sleeve in light and dark.](evidence/landing-story-2026-12-03.jpg)

## Landing coverage

| Surface                       | Verified behaviour                                                                                                                                                                                                                                                                                                                                                                |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First screen                  | The file picker is visible at default text size in all 17 artwork viewports, including 320 × 568 portrait and short landscape. Enter opens the native chooser. A real PDF opens in the editor during the fan animation. A replay finishes with the original sheet order.                                                                                                          |
| Toolkit                       | Redact, Compress and OCR populate the same search index as typing and return focus to the field. Keyboard search, clear, no results, and the standalone Merge and editor export routes were exercised. A real merge produced a two-page PDF in Chromium and WebKit.                                                                                                               |
| Scroll and privacy            | The binding engages after the leaves meet. The signed page finishes sliding into its sleeve once the illustration is fully visible, including on a 1440 × 1000 screen that reaches the footer early. Reversing to the same scroll offset restores its position. The privacy link opens the policy, and the return link focuses the native file input.                             |
| Appearance and accessibility  | Phone, tablet, laptop and desktop were reviewed in both themes. The lowest settled text contrast measured 5.19:1 in light and 7.64:1 in dark. The 68 Chromium artwork cases combine 17 viewports, two themes and normal or doubled root text. The artwork regression compares the matte sheet and its blue printed heading with paper and cobalt samples from each official logo. |
| Static and constrained states | Reduced motion, forced colours, Save-Data, constrained memory and unavailable animation support leave a complete static illustration. The artwork remains decorative in the accessibility tree.                                                                                                                                                                                   |
| Installed and offline         | The cached landing reopened and rendered a local PDF offline in Chromium and WebKit. On a fresh 320px-wide phone the four-second offline-ready notice temporarily overlaps the illustration. The file picker remains clear at normal and doubled text size.                                                                                                                       |
| Social preview                | The shared renderer captures the actual settled fan from the build. Two independent renders produced identical 1200 × 630 PNGs. The landing and recovery documents use the same versioned image and alternative text.                                                                                                                                                             |

The shared reveal suite exercised 44 layouts per engine in Chromium and WebKit, including reading-line jumps, fragments, focus and privacy navigation. The checks used software browsers and emulated touch. Physical devices and spoken screen-reader output remain untested in this pass.

Run `pnpm run build`, serve the output, and set `E2E_URL` to the preview origin for `pnpm run test:e2e:artwork`.
