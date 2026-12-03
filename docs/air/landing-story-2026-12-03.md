# CloakPDF landing story

3 December 2026 · Local production build · Air 1.8.9

The opening puts the PDF picker alongside the five-sheet fan on wide screens and ahead of it on phones. In **Combine & convert**, two numbered sample sheets settle into one open volume. Both page numbers remain visible. The fan opens on a numbered mountain sketch with a proofreader’s tick. In the toolkit, the mountain and a separately drawn suspension bridge become facing pages with one spine. The local raster preserves the Cloakyard glass object’s photographed bevel and transmission. The privacy chapter still describes optional downloads and ends with the source link. **Editor** in the navigation returns to file intake.

![The five glass sheets, the engraved two-page spread in both themes and the generated social preview](evidence/landing-story-2026-12-03.jpg)

## Browser evidence

- Checked nine viewports in light and dark in Chromium and WebKit, from 320 × 568 to 1920 × 1080, including 568 × 320 and 844 × 390 landscape phones. **Browse files** was fully visible in every initial viewport at default text size. Its lower edge was at 540 px on the 320 × 568 phone and 501 px on the 1280 × 720 laptop. All 36 cases reflowed with doubled text and zero horizontal page overflow.
- Inspected loose, intermediate and bound positions in both engines. The two leaves converge as the reader scrolls. Returning to the same scroll position restores the measured pose. Reduced motion, forced colours, low reported memory, Save-Data and missing artwork support show the bound spread. Enabling Save-Data during the visit clears the artwork animation and pending editorial reveals.
- Used the search shortcut, opened **Merge PDFs**, cleared an empty search and opened the editor through **Compress PDF** in both engines. The illustration leaves with the category list and returns when search clears. A direct visit to `#privacy-model` focused the chapter and exposed its source link.
- The production artwork suite passed 68 layout/theme/text cases and its live file-entry and lifecycle tests. The added assertions cover initial picker visibility, the two-sheet movement and static restrictions. The social renderer captured the same finished fan for the 1200 × 630 card. On the front pane, a central clear patch measured RGB 198/202/211 in light and 158/165/173 in dark. The regression samples the actual paint and limits the distance between the median red and blue channels to 32, alongside a brightness range in each theme.
- The full smoke suite passed with the documented demo fixtures, along with all 491 unit tests. An installed Chromium visit reloaded offline and the service worker served both glass images.

Run `pnpm run build`, serve its output, and set `E2E_URL` to the preview origin for `pnpm run test:e2e:artwork`. These checks cover software browsers and emulated input. Physical-device and spoken assistive-technology acceptance remain open.
