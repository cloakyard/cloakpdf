# Build-only node-resolve patch — 2026-12-13

`@rollup/plugin-node-resolve@16.1.0` uses `deepmerge` once, to copy its fixed
`defaults` object before recursively freezing the public `DEFAULTS` export.
The defaults contain only arrays, strings and booleans. Options are combined
separately with object spread; package metadata is not passed to deepmerge.

[GHSA-gcqx-w48m-w2h4](https://github.com/advisories/GHSA-gcqx-w48m-w2h4) was updated
on 2026-10-27 and has no patched deepmerge release. Replace that one copy with
Node's native `structuredClone` in both published CJS and ESM entry points, then
remove the now-unused dependency through a version-scoped pnpm override.
The repositories build on Node 24. No replacement library or advisory suppression
is added. The normal pnpm patch hash pins these edits; unused patches fail install.

Remove this patch and its override when the upstream resolver no longer depends
on deepmerge. The patch applies only to 16.1.0 and must be reassessed on upgrades.

On 2026-12-13 the 16.1.0 patch passed a frozen install and production build.
Both CJS and ESM entry points exposed the expected recursively frozen defaults
and created the resolver. The lockfile no longer resolves deepmerge.

The original 16.0.3 validation covered both entry points, identical recursively frozen
default values, resolver creation, absence of the removed dependency, production
build and exact pre/post application/service-worker bytes. OSV scans the resulting
lockfile; existing separately approved exceptions remain explicit. Evidence is in
`docs/air/evidence/consistency-2026-10-28/`.

## Tesseract.js 7.0.0 worker cleanup

A failed language download or initialization leaves the upstream creation promise pending.
The adapter patch rejects it, stops the worker, and rejects unfinished jobs on cancellation
or a worker crash. CloakPDF passes its scan's abort signal and uses the package's
same-origin worker asset. Recheck this patch when upgrading Tesseract.js.
