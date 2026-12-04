# CloakPDF logo assets

A folded paper report sits inside a cobalt file with a frosted front. A slim lip crosses the lower page and softens the printed table behind it. Its heading and fold use CloakPDF blue, `#327DE5` in light appearance and `#285C9A` in dark appearance.

| Asset                                   | Use                                                                         |
| --------------------------------------- | --------------------------------------------------------------------------- |
| `public/cloakpdf-mark.svg`              | Adaptive circular SVG for the family directory, social card and browser tab |
| `public/cloakpdf-mark-{light,dark}.svg` | Fixed circular appearances for responsive page, editor and recovery headers |
| `public/icons/favicon.svg`              | Copy of the circular master at the established favicon URL                  |
| `public/icons/safari-pinned-tab.svg`    | Single-color folded-report silhouette for Safari                            |
| `public/icons/cloakpdf-app-icon.svg`    | Editable square launcher master                                             |

Run `pnpm generate-icons` to refresh the favicon and installed-app assets. The generator extends the neutral field to all four edges for OS masking and scales the maskable foreground to 95% so the full sleeve stays inside the manifest’s 40%-radius safe circle. The 48 px ICO uses the circular web drawing.

Run `pnpm build`, then `pnpm generate-og` and `pnpm build` to publish the updated artwork into the local production bundle.
