# Test fixtures

The PDF fixtures in this directory are local-only. `*.pdf` is ignored by
`tests/fixtures/.gitignore`; the names may appear in source and documentation,
but the documents themselves are not committed.

## Current local fixture set

### Reproducible demo alternative

Run `python3 scripts/generate-demo-fixtures.py` (requires ReportLab and Pillow)
to generate synthetic PDFs under `tests/fixtures/demo/`: a single-page text
document, a 4-page text document, a 4-page mobile editing sample, a 16-page
text document, and a 3-page raster-only scan. These contain no personal data and never overwrite the
original fixtures. Uncompressed text and seeded raster noise exercise both
lossless text preservation and image-heavy compression.

With the dev server running, use `E2E_DEMO_FIXTURES=1 pnpm test:e2e:smoke`
and `E2E_DEMO_FIXTURES=1 pnpm test:e2e:extended`. The standalone, compression,
responsive motion, mobile editor and modal system suites use the demos.
The mobile sample includes the Find & Act query and distinct headings that
survive the crop and first-page deletion for Markdown verification. Other editor suites still use the local
`sample.pdf` and `multipage.pdf`. Ask PDF's content-specific ground-truth
assertions still require the original documents. Synthetic coverage is not
a claim that those original documents were tested.

### Original documents

These are the files against which the browser suites are currently calibrated.
The hashes make an accidental replacement obvious.

| Filename                                | Document / shape                                                               | Primary test roles                                                                                    | SHA-256                                                            |
| --------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `sample.pdf`                            | 4-page A4 résumé with selectable text, contact details, and PII                | Default Ask PDF extraction; standalone password, compare, and signature workflows; editor smoke flows | `3f5a978da4109c430dcea470030d3e5b5588923ed6c90f038febd9da78c2494b` |
| `multipage.pdf`                         | 33-page landscape US Letter “The Complete Guide to Building Skills for Claude” | Optional long-document Ask PDF retrieval; editor/page interaction tests; standalone merge             | `66cbcc06df9271e0bb59986582646f0c4c7c94697554f893f937a5a55cef736d` |
| `Sample Scanned Doc.pdf`                | 7-page US Letter scanned/image-rich document with very little extractable text | Positive Extract Images path; image-dominant compression; standalone merge                            | `ef1340fcbb99bdb25e74c524072d72eaa99502fb215d20f1d8c124e91bda721f` |
| `The Complete Generative AI Leader.pdf` | 16-page US Letter text-heavy guide                                             | Text-dominant compression; standalone merge                                                           | `08a4b489b67b58a82155f9bf22516a8f75fa19e20c11e0a450c09210e1b2fc05` |

Images to PDF uses the shipped Apple touch icon and social preview PNGs.
The tracked `colours.heic` is a synthetic 96 × 64 HEVC still encoded with
libheif and Kvazaar at quality 95. Its left half is red and its right half
is blue. The browser suite also drops those bytes as a MIME-less `.HEIF`
and checks both images in the exported PDF. It generates the other formats
locally with Sharp and inline SVG.

## Which suites require what

- `tests/e2e/standalone-tools.e2e.ts` requires all four PDFs above. It uploads
  every PDF to Merge, uses the scanned document for extraction, and uses
  `sample.pdf` for the security tools plus a temporary first-page derivative
  for the pixel comparison.
- `tests/e2e/ai-tools.e2e.ts` uses `sample.pdf` by default. Run with
  `FIXTURE=multipage` to exercise retrieval over the 33-page skill-building
  guide.
- Most editor browser tests use `multipage.pdf`; compression uses all four.

## Optional extended editor probes

With `vp dev` running, `pnpm test:e2e:extended` runs the slower, focused
regressions that are intentionally kept out of the regular E2E aggregate:
rotation state/export, compression quality, pen and palm-rejection input,
annotation font embedding, live stamp preview, and desktop/mobile placement
resize. These probes use the same `CHROME_PATH` and `E2E_URL` overrides as the
regular browser suites and write any visual artifacts to a temporary directory.

Run `shasum -a 256 tests/fixtures/*.pdf` to verify the local copies.

## Privacy

Use disposable or explicitly approved documents. The app processes these PDFs
inside the local browser and the tests do not upload their bytes, but ignored
files can still be read by anyone or anything with access to your working copy.
