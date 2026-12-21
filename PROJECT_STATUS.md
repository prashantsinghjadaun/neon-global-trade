# NEON-008 · Project status

**Complete locally on main.** All [17 homepage sections](REQUIREMENTS_CHECKLIST.md) are present. All [11 audit findings](docs/NEON-004-IMPROVEMENT-BACKLOG.md) remain closed. No confirmed release-blocking defect remains.

[Release-readiness report](docs/NEON-008-RELEASE-READINESS-REPORT.md) · [Run the project](README.md#build-and-verify) · [Documentation](docs/README.md)

## Verified

- The catalogue now retains its content when a delayed close event arrives after a rapid reopen. The regression covers the same card and a different card.
- TypeScript, ESLint, production build, offline generation and both Chromium suites passed. Nine widths, 17 ordered sections and all 16 original photographs passed without horizontal overflow or unexpected browser errors.
- Initial WebP transfer matched NEON-007 at 462,174 bytes on mobile and 1,060,904 bytes on desktop. Axe reported zero violations on the two initial HTTP layouts tested.
- The clean installation and build passed on the incoming checkpoint. The dependency graph is unchanged. A Node 24 CI workflow is configured and has no hosted result yet.

## Limits and remaining review

Enquiries use unencrypted local storage and sample data. The network is illustrative and no verified reviews were supplied. Firefox and WebKit stopped before page load in this environment. [Manual checks](docs/TESTING.md#manual-checks) remain for Firefox, Safari, physical devices, zoom and screen readers.

**Privacy review required before public sharing.** Git history includes a direct author email. The [report](docs/NEON-008-RELEASE-READINESS-REPORT.md#repository-and-assignment) records the exposure without reproducing the address. History and Git settings are preserved. The project remains local.
