# NEON-008B · Project status

**Complete locally on main.** All [17 homepage sections](REQUIREMENTS_CHECKLIST.md) are present. All [11 audit findings](docs/NEON-004-IMPROVEMENT-BACKLOG.md) remain closed. No confirmed release-blocking defect remains.

[Visual comparisons and verification](docs/NEON-008B-MICROSCOPIC-POLISH-REPORT.md) · [Release-readiness report](docs/NEON-008-RELEASE-READINESS-REPORT.md) · [Run the project](README.md#build-and-verify) · [Documentation](docs/README.md)

## Verified

- Reviewed all 17 sections against `01b6651`. Refined tablet image framing, landscape controls, mobile focus indicators, copy, enquiry spacing and footer alignment. Hero text now stays fully opaque while it moves.
- The catalogue retains its content when a delayed close event arrives after a rapid reopen. The regression covers the same card and a different card.
- TypeScript, ESLint, production build, offline generation and both Chromium suites passed. Nine widths, 17 ordered sections and all 16 original photographs passed without horizontal overflow or unexpected browser errors.
- Initial WebP transfer matched NEON-008 at 462,174 bytes on mobile and 1,060,904 bytes on desktop. Axe reported zero violations on the two initial HTTP layouts tested.
- NEON-008 verified installation and build from a clean copy. The dependency graph is unchanged. A Node 24 CI workflow is configured and has no hosted result yet.

## Limits and remaining review

Enquiries use unencrypted local storage and sample data. The network is illustrative and no verified reviews were supplied. Firefox and WebKit stopped before page load during NEON-008. NEON-008B used Chromium. [Manual checks](docs/TESTING.md#manual-checks) remain for Firefox, Safari, physical devices, zoom and screen readers.

**Privacy review required before public sharing.** Git history includes a direct author email. The [report](docs/NEON-008-RELEASE-READINESS-REPORT.md#repository-and-assignment) records the exposure without reproducing the address. History and Git settings are preserved. The project remains local.
