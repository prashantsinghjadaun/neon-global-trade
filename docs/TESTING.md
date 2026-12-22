# Testing Neon

Use Node.js 24 and npm from the project root. The package accepts Node 22 from 22.13 within that major, or Node 24 and later. Node 24 is the locally verified version. The lockfile pins Playwright and the other tools. First-time setup needs access to the npm registry and Playwright browser downloads.

## Production preview

```sh
npm ci
npx playwright install chromium --only-shell
npm run lint
npm run build
npm test
```

On Linux hosts that need browser libraries, use `npx playwright install --with-deps chromium --only-shell` for the install step. System dependency installation may require administrator access. The build includes `npm run typecheck`. Tailwind scans `index.html` and application TypeScript files explicitly. The layout test checks that a utility found only in test code stays out of the build. Tests start a Vite preview of `dist/` on a free port at `127.0.0.1` and close it at the end. Rebuild after changing application code.

## Offline preview

```sh
npm run offline
npm run test:offline
```

This rebuilds the app and writes `Open-Neon.html` beside `public/`. The runner resolves a file URL from its own location so directory names can contain spaces. The same functional checks run against this file. Axe runs only over HTTP. Browsers can handle storage under `file://` differently. Prefer the production preview for comparing tabs.

## Optional settings

No settings are required on a standard machine.

| Variable | When to use it |
| --- | --- |
| `BASE_URL` | Give `npm test` an absolute URL to an existing local build without a fragment. It skips the preview server. `test:offline` always selects the generated file. |
| `PLAYWRIGHT_BROWSERS_PATH` | To use a custom browser cache, set the same directory during browser installation and testing. |
| `PW_SINGLE_PROCESS` | Set to `1` only for a restricted local Chromium environment. Any nonempty value enables this mode. Leave it unset for ordinary runs and CI. |

## What the suite checks

[homepage.mjs](../tests/homepage.mjs) runs against a fresh browser context using synthetic data. It tests invalid storage, deletion and downloads. Use a disposable test origin for manual experiments too.

| Area | Evidence |
| --- | --- |
| Page structure | 17 sections in order, valid anchors, 16 decoded WebPs, page width and clipped controls at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px |
| Navigation | Direct links and reloads, history, sticky header, mobile menu at 959/960 px, short landscape menu and hero actions, logo targets, keyboard and emulated touch |
| Trade and logistics | Transport selection, swap, Enter validation, cargo and product handoff, filters, service previews, stage details and network highlights |
| Dialogs | Modal state, focus return, dismissal and scrolling on five screen sizes. At 320 × 568, reopen the same or a different card before the queued close arrives. |
| Enquiries | Visible shortcuts and first field on short phones, validation, JSON download, deletion, cross-tab changes, blocked writes, malformed data and recovery while retaining the draft |
| Accessibility | Axe on the initial page at 390 and 1440 px over HTTP, contrast, computed field names and errors, visible keyboard focus and motion preferences |
| Failure handling | Two deliberately aborted hero requests are matched by URL and error. The suite checks retry, hero text opacity during slide changes, late responses and unexpected console or page errors. |

The accessibility-tree assertions use Chromium DevTools Protocol. The request-failure assertions also depend on Chromium diagnostics. A browser swap alone would not produce equivalent coverage.

## Continuous integration

The [verification workflow](../.github/workflows/verify.yml) defines a read-only Ubuntu job with Node 24 on pushes and pull requests. It installs locked dependencies, lints, type-checks and builds, installs Chromium with system libraries and runs the production suite. Offline checks are local. The workflow has been checked locally and has no hosted result yet.

## Manual checks

See the [NEON-009A checklist](NEON-009A-FINAL-ACCEPTANCE-REPORT.md#candidate-checks-still-pending) for the pending browser, phone, zoom and VoiceOver steps.

- [ ] In Firefox and Safari, load `#products` and `#contact` directly, reload and use Back. Check header clearance, menu focus and Escape.
- [ ] Switch Sea → Air → Land, try empty and valid routes with Enter, then filter products. Close and immediately reopen a detail dialog. Confirm the right title, scroll position, Close control and return focus.
- [ ] Save a sample, inspect the JSON and delete the record in another tab. Check that a draft survives. In a disposable profile, block storage and confirm that the warning and retry work.
- [ ] On physical iOS and Android phones, rotate the screen, open the keyboard and follow the supply-chain Details link. Check reachability and horizontal scrolling at 200% desktop zoom.
- [ ] With a screen reader, check navigation landmarks, field errors, stage announcements, dialog names and save confirmation. Try reduced motion.

See the [visual checks](NEON-008B-MICROSCOPIC-POLISH-REPORT.md) for current results and the [release report](NEON-008-RELEASE-READINESS-REPORT.md) for browser limitations.
