# CloakPDF landing story

4 December 2026 · Local production build · Air 1.8.11

A field report dated **18 May** and its approval page follow the reader from the file picker to the privacy section. The opening illustration fans four leaves and a cover behind the real picker. At the end, the signed approval slides into the same blue corner sleeve. The paper stays warm and matte. A fine etched texture, a polished lip and a slight diffusion of the ink underneath distinguish the frosted pocket.

![The field report in its corner sleeve, the bound pair of pages and the filed approval, in light and dark.](evidence/landing-story-2026-12-03.jpg)

## Toolkit artwork

| Chapter           | What scroll reveals                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Combine & convert | The scan brackets fade from the loose approval sheet. It meets the report as page 02, then two stitches close over their shared spine.                        |
| Secure & sign     | A pen stroke fills the empty signature line on that approval. A pressed-glass certificate seal settles beside it.                                             |
| On-device AI      | The printed date is underlined first. A laptop then answers “When was the visit?” with “18 May” and cites page 1. The illustration uses fixed sample content. |

![The bound report, signed approval and locally cited answer in both appearances.](evidence/landing-toolkit-chapters.jpg)

The artwork is decorative. Each chapter keeps its real heading, description and tool actions. Search temporarily replaces the chapters with ranked tools. On phones, the AI example accompanies a desktop availability note. At narrow widths the artwork sits below the introduction so the source and answer remain legible.

## Verification

- Inspected the five illustrations in Chromium and WebKit at 390 × 844, 768 × 1024, 1280 × 720 and 1440 × 900, in light and dark. The phone check used a mobile user agent and touch emulation.
- The artwork regression covers 68 combinations of viewport, theme and normal or doubled root text. It samples the exposed paper, the blue cast of the pocket and the cobalt dog-ear against the official marks.
- Forward and reverse scroll checks cover the binding, signature, seal, source underline, answer and filing motion. Reduced motion, forced colours, Save-Data, constrained memory and unavailable animation retain the completed poses.
- Opened a real PDF during the initial fan, returned to the landing and opened Merge. Checked search, clear, toolkit restoration and the file handoff to the editor.
- The shared reveal suite passed 44 layouts in each engine, including fragment navigation, focus and reduced motion. Both engines returned every toolkit scene to its previous pose after reversing scroll. The illustrated chapters made no external network requests.
- Regenerated the 1200 × 630 social image from the settled opening illustration and checked its built metadata on the landing and recovery pages.

The review used software browsers. Physical devices and spoken screen-reader output remain untested.

Run `pnpm build`, serve the output and set `E2E_URL` to the preview origin for `pnpm test:e2e:artwork`.
