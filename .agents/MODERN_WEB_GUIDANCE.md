# Modern Web Guidance

Development-only skill from [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance), installed with npx skills for Codex and Claude Code. It is not an application dependency or a shipped asset.

- Upstream commit: `9eb7c2884b645e85d6da1731fcaa96f5146f01a6`
- Skill version: `2026_11_26-0b45137d`
- Unmodified skill-folder SHA-256 (skills v2): `3bbe99737af239ef4acf33763f7cdf2c9695a0f9a46d07597908a264708d7002`
- Canonical files: `.agents/skills/modern-web-guidance/`; Claude Code uses a symlink.

Use `DISABLE_TELEMETRY=1` for CLI commands. Search for applicable guides before a task. A legacy scan covers part of the corpus; verify findings and review relevant guides and real app views. Keep Air's approved design, privacy boundaries, cross-browser fallbacks and output fidelity. Propose substantial visual or architectural changes before implementation.

Update with:

```sh
DISABLE_TELEMETRY=1 npx --yes skills@latest add GoogleChrome/modern-web-guidance --skill modern-web-guidance --agent codex claude-code --yes
```

Record the new upstream revision and verify hashes after updating. Run `DISABLE_TELEMETRY=1 npx --yes skills@1.10.0 list --json` and confirm the installed skill has status `tracked`.

## Attribution and licenses

Copyright GoogleChrome/modern-web-guidance contributors. The skill folder is copied without modifications. Software code is under [Apache 2.0](licenses/modern-web-guidance-APACHE-2.0.txt). Guide documentation is under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Portions derive from [MDN Web Docs](https://developer.mozilla.org/) by Mozilla Contributors, and [W3C](https://www.w3.org/), [WHATWG](https://whatwg.org/) and [IETF](https://www.ietf.org/) specifications. See [upstream licensing](https://github.com/GoogleChrome/modern-web-guidance/blob/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/README.md#license).
