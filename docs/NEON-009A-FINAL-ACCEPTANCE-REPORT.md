# NEON-009A · Final local acceptance

**Ready for local review.** All [17 sections](../REQUIREMENTS_CHECKLIST.md) appear in order on one homepage. The official assignment and the separate white-and-orange direction were checked against the implementation. The dark typography, photography and trade content remain intact. No missing section or unsupported testimonial, certification, statistic or contact claim was found. The map is illustrative. No verified reviews were supplied. Enquiries use unencrypted browser storage and send nothing to Neon.

**Local candidate** · `NEON-FINAL-RELEASE-CANDIDATE.zip` in the development project root. Extract it fully and open `neon-global-trade/Open-Neon.html` beside `public/`. The HTML includes the script, styles and both fonts. The archive also includes the original Latin WOFF2 files in `fonts/`, notices, source, configuration, tests, lockfile, documentation and final screenshots.

## Evidence and correction

| Check | Result |
| --- | --- |
| Source | `main` at `745b26b` was the clean 29-commit baseline. `b0aaa52` is the tested build correction. The ZIP comment identifies the final packaging checkpoint. |
| Reproducibility | The clean copy scanned 10,617 dependency files and produced 82,700 bytes of CSS. Tailwind now scans only `index.html` and TypeScript sources. A test-only utility reproduced the leak and is excluded by the fix. Both builds now produce 45,188 bytes of CSS and identical 390,365-byte offline HTML. No other application change was needed. |
| Clean setup | Node 24.11.1, npm 11.6.2. `npm ci` installed 187 packages from the lockfile. Dependency listing, `npm run typecheck`, `npm run lint`, `npm run build`, `npm test`, `npm run offline` and `npm run test:offline` passed in the clean copy. |
| Chromium 151.0.7922.34 | Production HTTP and offline file passed at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px, plus short-screen checks. No unexpected browser errors or horizontal overflow. Navigation, fragments, freight changes, route validation, filtering, dialogs, rapid reopening, supply chain, recovery and JSON export passed. The [11 prior findings](NEON-004-IMPROVEMENT-BACKLOG.md) remain closed. |
| Visuals and transfer | Full-page captures matched the approved baseline at all nine widths. All 16 WebPs decoded. Two cache-disabled loads per size, before scrolling and 1.4 seconds after fonts settled, matched 462,174 bytes at 360 × 740 and 1,060,904 bytes at 1440 × 900. |
| Accessibility | Axe reported zero violations on the initial HTTP page at 390 and 1440 px. Keyboard-only automation checked visible focus, menu access, filter selection, Escape, focus return, reduced motion and the first invalid field. Chromium’s accessibility tree exposed stable labels and error descriptions. Spoken output is unverified. |
| Reflow | From a 1440 × 900 reference, simulated 125%, 150% and 200% using 1152 × 720, 960 × 600 and 720 × 450 CSS viewports with matching device scale factors. All passed the keyboard path without clipped text or horizontal overflow. Native Chrome exited before loading. Browser-menu zoom remains pending. |
| Other browsers | SafariDriver 27.2 exited before a session opened. No native Firefox installation was available. Playwright Firefox and WebKit had failed to launch in [NEON-008](NEON-008-RELEASE-READINESS-REPORT.md). Those failed launches were not repeated. Only Chromium has a passing result. |
| Archive | CRC and extraction checks cover every entry. Git metadata, dependencies, caches, environments, credentials, enquiry records and the private brief are excluded. The extracted preview was checked offline before installing packages. |

## Candidate checks still pending

Use synthetic data only. For browser tests, run `npm ci`, `npm run build` and `npm run preview` from the extracted project and open the printed local address. Use a fresh profile for storage tests.

- [ ] **Safari and Firefox.** In each, load `#products` directly, reload, follow Contact, then use Back. Confirm the sticky header clears each heading. Tab through the menu, switch Sea → Air → Land and check photo and mode agreement. Submit empty, identical and different locations with Enter. Only the valid route should reach the enquiry.
- [ ] **Dialogs and records.** Filter by Materials. Open a product and a service, scroll, close with Escape and immediately reopen the same and a different card. Check the title, scroll reset and return focus. Select all eight stages. Save a sample, open its JSON, delete the entry in a second tab and check the first tab updates. In a disposable profile, set `neon.enquiries` to `{` in the browser storage inspector. Reload, cancel removal, then confirm removal and retry saving. Keep any real records out of this test.
- [ ] **Physical iPhone and Android.** On trusted private Wi-Fi, use a local preview reachable from the phone. In portrait and landscape, check menu and header, hero crop, text, taps, product and service dialogs and the supply-chain Details link on short screens. Open the keyboard, scroll between fields, trigger errors, correct them, save a sample and inspect the download. Try footer links and Back to top. Remove the sample and its downloaded file.
- [ ] **Native zoom.** Use browser zoom controls at 125%, 150% and 200%. Check readable text, reflow, focus visibility, menu, dialog Close and form controls. Restore the original zoom.
- [ ] **macOS VoiceOver.** In Safari, press Command–F5 to start. Open the rotor with Control–Option–U and navigate landmarks and headings. Use Control–Option–Right Arrow and Control–Option–Space to visit and activate controls. Listen for the dialog title and focus return, stage updates, each field label, its required error once and the local save confirmation. Turn VoiceOver off when finished.

**Release boundary.** Klanvision’s final submission instructions are pending. Git history contains a direct author email. Review its visibility separately before sharing. The identity and existing commits were preserved. Hosted CI is unverified. No visibility decision, remote, publication, deployment, tag or submission was made.
