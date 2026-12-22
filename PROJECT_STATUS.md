# NEON-009A · Local release candidate

**Complete locally on main.** All [17 sections](REQUIREMENTS_CHECKLIST.md) are present. The [11 earlier audit findings](docs/NEON-004-IMPROVEMENT-BACKLOG.md) and rapid dialog reopening remain resolved.

[Final acceptance and manual checks](docs/NEON-009A-FINAL-ACCEPTANCE-REPORT.md) · [Run locally](README.md#run-locally) · [Visual evidence](docs/NEON-008B-MICROSCOPIC-POLISH-REPORT.md)

## Verified

- Continued from `745b26b`. Build correction `b0aaa52` limits Tailwind scanning to application sources. Clean and working builds now generate identical offline HTML.
- Clean installation, TypeScript, ESLint, production build, offline generation and both Chromium suites passed. Full-page renders at all nine widths matched the approved visual baseline. All 16 original photographs and both fonts remain available.
- Chromium keyboard testing, field descriptions, reduced motion and three simulated zoom layouts passed. Initial WebP transfer remained 462,174 bytes on mobile and 1,060,904 bytes on desktop.
- The local candidate is `NEON-FINAL-RELEASE-CANDIDATE.zip` in the development root. Extract the whole archive and open `neon-global-trade/Open-Neon.html` with `public/` beside it.

## Pending

Native Safari and Firefox, physical phones, browser-menu zoom and VoiceOver still require manual verification. Hosted CI has no result. Enquiries remain local and unencrypted. The network is illustrative and no verified reviews were supplied.

Klanvision’s final submission instructions and separate candidate authorization are pending. Git history contains a direct email. History and identity are preserved. No publication or submission has taken place.
