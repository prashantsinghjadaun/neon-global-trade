# NEON-008 · Release readiness

**Ready for local review.** All [17 homepage sections](../REQUIREMENTS_CHECKLIST.md) are present. All [11 NEON-004 findings](NEON-004-IMPROVEMENT-BACKLOG.md) remain closed. No confirmed P0, P1, P2 or P3 defect remains open. Browser coverage and Git email visibility still need review before public sharing.

## Dialog failure resolved

The original short-screen scroll assertion failed on the second focused run at 320 × 568. The warehouse dialog initially had 659 px of content in a 523 px viewport. A delayed native `close` event from the previous opening then cleared the new selection. Only the 61 px header remained. The modal was still open and its image had decoded. Reopening the same card could also skip the layout effect because the selected object had not changed.

Six delayed-image probes showed the same scroll range before and after decoding. The new deterministic regression failed on the original build with a missing product title and no scroll range. This confirms a real interaction defect matching the old symptom. No trace survives to prove the cause of the original NEON-007 run.

[Catalogue](../src/components/Catalogue.tsx) now gives each opening a fresh selection and ignores queued close events while the dialog is open. The [regression](../tests/dialogs.mjs) reopens the same and a different card, waits for the close event and next frame, and checks the title, modal state, scroll range, reset and focus return. No delay or relaxed assertion was added. The isolated fix passed 69 rapid transitions and 12 runs of the original check. Both final suites passed.

## Verification evidence

| Check | Actual result |
| --- | --- |
| Clean setup | `npm ci`, dependency listing and production build passed in a temporary copy of tracked files at `c3b6560`, before the repair. Node 24.11.1 and npm 11.6.2. The locked dependency graph is unchanged. |
| Final application | `npm run typecheck`, `npm run lint`, `npm run build` and `npm run offline` passed. Regenerating from the same build produced identical 390,139-byte HTML. Keep `public/` beside it. |
| Chromium 151.0.7922.34 | `npm test` on production HTTP and `npm run test:offline` on the local file passed. Nine widths from 320 to 1920 px, five dialog and logistics sizes, all 16 WebPs decoded, no horizontal overflow or unexpected browser errors. |
| Interaction coverage | Fragments, history, menu resizing, hero transitions and retries, route validation, filters, native dialogs, supply-chain details, saved entries, recovery, downloads, keyboard and emulated touch passed. Two intentional image aborts per suite were checked separately. |
| Accessibility | Axe found zero violations on the initial HTTP page at 390 and 1440 px. Contrast and computed label checks passed. The [20-state result](NEON-007-RESILIENCE-REPORT.md#final-verification) comes from NEON-007 and was not repeated. |
| Initial image transfer | Two cache-disabled loads per size, measured before scrolling 1.4 seconds after fonts settled. Two WebPs transferred 462,174 bytes at 360 × 740 and six transferred 1,060,904 bytes at 1440 × 900. Both match NEON-007. |
| Other engines | Playwright Firefox 153 aborted with SIGABRT and WebKit 26.5 exited with code 134 before page load. No site result for either. Native Safari and physical phones remain unverified. |

## Repository and assignment

The [README](../README.md) includes production screenshots, setup and limitations. The [documentation index](README.md) separates current guidance from historical reports. The [architecture guide](ARCHITECTURE.md) covers component state, data flow, recovery, navigation, typography and imagery. The existing React and TypeScript structure remains intact.

The white and orange homepage retains its mark and all 16 [original images](IMAGERY.md). The network is illustrative. Section 15 invites feedback and discloses that no verified reviews are available. Section 16 stores samples in unencrypted local storage and sends nothing. The assignment PDF remains outside Git. [Font and library notices](../public/THIRD_PARTY_NOTICES.txt) are included.

**Portability.** Package and lockfile now agree on the Node versions supported by the test and lint tools. The offline command resolves its own file URL. Tracked scripts need no machine-specific executables. This restricted desktop used `PW_SINGLE_PROCESS=1`. The [CI workflow](../.github/workflows/verify.yml) targets Node 24 and standard Chromium. YAML and script mapping passed local checks. GitHub Actions has not run. See [testing details](TESTING.md).

**Hygiene.** Required source, scripts, configuration, lockfile and assets are tracked. Builds, caches, environment files, offline output and sample downloads are ignored. The history review and changes in this phase revealed no committed credentials, personal enquiries or absolute machine paths. Tests use synthetic entries.

**Git privacy.** 18 of the 20 commits through `c3b6560` contain a direct author and committer email. NEON-008 commits use the configured identity as well. Sharing Git history would expose that address. Review whether that visibility is acceptable before publication. Changing future Git settings would leave existing metadata intact. No identity settings or prior commits were changed.

## Local checkpoints

| Commit | Work |
| --- | --- |
| `c3b6560` | Preserved NEON-007 baseline on `main` |
| `a62c616` | Dialog repair and rapid reopen regression |
| `4f5705e` | Portable offline runner, Node requirements and ignore rules |
| `085afd4` | Read-only verification workflow |
| `1affac1` | README, final screenshots, documentation index, architecture, testing and requirements |

The following documentation commit records this report and [project status](../PROJECT_STATUS.md). No publication, deployment, tag, archive or submission was made.

## Remaining manual checks

- [ ] In Firefox and Safari, check sticky anchors, freight selection, filtering, rapid dialog reopening and keyboard focus.
- [ ] On iOS and Android, rotate the phone, use the on-screen keyboard and follow a supply-chain detail link.
- [ ] Try zoom and a screen reader. Verify error announcements, offline storage behaviour and a sample JSON download.

The [manual checklist](TESTING.md#manual-checks) gives the expected interactions.
