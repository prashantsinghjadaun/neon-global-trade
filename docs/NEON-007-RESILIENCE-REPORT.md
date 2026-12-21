# NEON-007 · Failure handling and resilience

**Closed 2/2 P2 and 2/2 P3 findings.** Work started on clean `main` at `a90db90`. Each correction has a separate commit and a regression test in the existing `tests/homepage.mjs` suite. All 11 findings in the [NEON-004 backlog](NEON-004-IMPROVEMENT-BACKLOG.md) are now closed.

## N4-07 · Enquiry storage · Fixed in `348cad8`

The original save handler treated a failed parse like a failed write. Typed outcomes now distinguish an absent key, valid entries, damaged JSON, unsupported records, blocked reads and failed writes. The form explains the problem and retains the draft.

**Review removal** offers Cancel and **Confirm removal**. The warning covers the entire saved collection, including any readable entries. Confirmation rereads the exact stored value. Changed or inaccessible data cancels removal. Only `neon.enquiries` can be removed.

Synthetic tests preserved the original bytes through attempted saves, cancellation and blocked removal. They also preserved a newer valid record from another tab and a replacement made before a storage event could arrive. After confirmed recovery, the draft saved successfully and deletion synchronised across tabs. Unrelated storage survived. Existing export and blocked-write retry tests passed.

`src/data/enquiry.ts` · `src/components/Contact.tsx` · `src/styles/contact.css` · `tests/storage-recovery.mjs`

[Original error](neon-007/storage-before.webp) · [Recovery choice](neon-007/storage-after.webp) · [Confirmation](neon-007/storage-confirm.webp) · [Draft retained](neon-007/storage-recovered.webp)

## N4-09 · Hero photographs · Fixed in `658368b`

The previous photo stayed visible after a failed request. Each slide now tracks its own load result. The last successful photo can remain while loading. Failure shows a transport icon, a mode-specific status and **Retry photo**. A delayed response only updates its own slide.

The production and offline suites deliberately aborted Air and Land once each. Both retained the correct selected mode and quote topic, then restored the correct image and accessible description on keyboard retry. Delayed Air completed after Air → Land → Sea → Land and left Land selected. Both motion preferences passed. Hero height stayed at 554.53 px at 390 px and 516.64 px at 320 px through failure and retry.

`src/components/Hero.tsx` · `src/components/Shared.tsx` · `src/styles/hero.css` · `tests/hero-failures.mjs`

[Original mismatch](neon-007/hero-before-390.webp) · [Air fallback](neon-007/hero-after-390.webp) · [Air retry](neon-007/hero-retried-390.webp) · [Land fallback](neon-007/hero-after-320.webp)

## N4-10 · Mobile menu · Fixed in `c7cd1e2`

CSS hid the toggle while React retained its expanded state. A media-query listener resets the disclosure on desktop entry. Header focus handling transfers focus when the current control disappears. Both listeners detach on unmount. Repeated 390 → 1280 → 390 and 959/960 px transitions, reopening, Escape, Products navigation and sticky positioning passed.

`src/components/Layout.tsx` · `tests/menu-resize.mjs` · [Before](neon-007/menu-before.webp) · [After](neon-007/menu-after.webp)

## N4-11 · Home links · Fixed in `831a2d1`

The links previously followed the artwork height. A minimum height and existing footer whitespace now expand the clickable area. The artwork, text, adjacent actions and header/footer geometry matched the original measurements. Keyboard focus, hit testing near both vertical edges and Home navigation passed.

| Viewport width | Both links before | Header after | Footer after | Header height |
| ---: | ---: | ---: | ---: | ---: |
| 320 | 89 × 24 | 89 × 44 | 89 × 48 | 64 |
| 360 | 98 × 27 | 98 × 44 | 98 × 51 | 64 |
| 390 | 98 × 27 | 98 × 44 | 98 × 51 | 64 |
| 1440 | 130 × 35 | 130 × 44 | 130 × 59 | 80 |

Rounded CSS pixels · `src/styles/header.css` · `tests/logo-targets.mjs`

[Header before](neon-007/logo-header-before.webp) · [Header after](neon-007/logo-header-after.webp) · [Footer before](neon-007/logo-footer-before.webp) · [Footer after](neon-007/logo-footer-after.webp)

## Final verification

- `npm run typecheck`, `npm run lint`, `npm run build` and `npm run offline` passed. Repeating the export produced the same 390,092-byte `Open-Neon.html`. Keep it beside `public/`.
- `npm test` passed on production HTTP and with `BASE_URL="file://$PWD/Open-Neon.html"` at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. All 17 sections, seven prior corrections, short screens, fragments, history and touch emulation passed. No horizontal overflow or unexpected browser errors. The hero test isolated the two deliberate request failures by URL and error.
- An earlier run stopped at the existing dialog scroll assertion. The failure did not recur in 15 focused repetitions or either final suite. The dialog code and assertions are unchanged. The cause remains unconfirmed.
- Axe reported zero violations across 20 production HTTP states, including three storage states and two image fallbacks. All 16 original WebPs decoded. Two cache-disabled runs per size matched the previous transfer totals before scrolling, 1.4 seconds after fonts loaded. At 360 × 740 two WebPs transferred 462,174 bytes. At 1440 × 900 six transferred 1,060,904 bytes.

## Limits and suggested NEON-008 priorities

Checks used Playwright Chromium 151.0.7922.34. Local browser storage remains unencrypted, and other browsers may restrict sharing under `file://`. Existing downloads cannot be recalled. No physical device, screen reader or other browser was tested. Prioritise those checks, browser zoom and a repeat of the short-screen dialog check before handoff.
