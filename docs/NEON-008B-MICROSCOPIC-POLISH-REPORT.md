# NEON-008B · Homepage polish

**17/17 sections reviewed in Chromium against `01b6651`.** The most visible changes bring actions into view on short screens, preserve the subject of each tablet freight photo and keep the headline legible during slide changes. No confirmed release blocker remains in the tested browser.

[Full desktop page](neon-008b/desktop-full.webp) · [Full mobile page](neon-008b/mobile-full.webp) · [Requirements](../REQUIREMENTS_CHECKLIST.md) · [Prior release checks](NEON-008-RELEASE-READINESS-REPORT.md)

## Section review and visual evidence

Each pair uses the same viewport, content selection and interaction. Screenshots use reduced motion except for the paused animation comparison. We matched the scroll position at the page top or within the section. Where earlier content became shorter, we aligned the same section with the sticky header so the comparison shows the same destination.

| Section and viewport | Observation, change and result | Evidence |
| --- | --- | --- |
| 01 · 640 × 360 | Contact extended below the menu viewport. Two columns show all six links in reading order, with the last row ending at y=259. | [Before](neon-008b/landscape-menu-before.webp) · [After](neon-008b/landscape-menu-after.webp) |
| 02 · 844 × 390 | The hero actions and slide controls were partly below the fold. Reduced vertical spacing and a height-aware headline bring them fully into view. | [Before](neon-008b/landscape-hero-before.webp) · [After](neon-008b/landscape-hero-after.webp) |
| 02 · 768 × 1024 | The diagonal masked the aircraft nose, truck grille and bow. Adjusted the focal points for the split tablet layout without changing any image files. | [Before](neon-008b/tablet-air-before.webp) · [After](neon-008b/tablet-air-after.webp) |
| 02 · 390 × 844 | A photo retry exposed a contrast dip during the 350 ms text fade. The copy now moves 5 px at full opacity. Pending retry has a progress cursor and no active hover inversion. Shown at the first animation frame with Air retry held pending. | [Before](neon-008b/hero-motion-before.webp) · [After](neon-008b/hero-motion-after.webp) |
| 03–04 · 360 × 740 | Service captions left isolated words. Balanced short descriptions and kept “high‑value” together. The keyboard outline on Materials crossed the All products indicator. Inset the ring and separated dialog Close focus from the frame. | [Before](neon-008b/filter-focus-before.webp) · [After](neon-008b/filter-focus-after.webp) |
| 05–06 · 360 × 740 | All three supplier benefits ended on a single word. Shorter sentences now explain checks, price comparisons and purchasing decisions in two lines each at this width. | [Before](neon-008b/supplier-copy-before.webp) · [After](neon-008b/supplier-copy-after.webp) |
| 07–09 · 390 × 844 | Expanded text began 3 px to the right of its label. A shared icon gap aligns both at x=50 on mobile. Adjusted paragraph wrapping through customs and inspection guidance. | [Before](neon-008b/documents-before.webp) · [After](neon-008b/documents-after.webp) |
| 10–12 | Improved line endings in stage records, the six-step timeline and warehousing copy. Preserved the eight-stage diagram, Details link, timeline markers and warehouse photo. The detail panel kept a constant height across all eight choices at seven tested sizes. | [Full mobile page](neon-008b/mobile-full.webp) |
| 13–15 | Retained the illustrative map, role highlights and explicit absence of verified reviews. Improved disclosure wrapping. Replaced the repeated service introduction with guidance on supplier terms, quote scope and handovers. | [Full desktop page](neon-008b/desktop-full.webp) |
| 16 · 844 × 390 | Only three shortcuts were even partly visible. One row now fits all five and moves the form panel from y=544 to y=302. Desktop import and export actions say “Start” because they open the form. | [Before](neon-008b/enquiry-actions-before.webp) · [After](neon-008b/enquiry-actions-after.webp) |
| 16 · 320 × 568 | The first field began below the screen. Tighter spacing brings it to y=510–557 and preserves the full local-storage notice. | [Before](neon-008b/short-enquiry-before.webp) · [After](neon-008b/short-enquiry-after.webp) |
| 17 · 320 × 568 | Wrapped services displaced neighbouring rows. Centred 48 px minimum targets align both columns. The copyright phrase stays together. | [Before](neon-008b/footer-before.webp) · [After](neon-008b/footer-after.webp) |

The white and orange identity, dark typography, Manrope and Inter, logo, React architecture and all 16 local WebPs are unchanged. The [desktop](neon-008/desktop.webp) and [mobile](neon-008/mobile.webp) opening captures matched the README images byte for byte. No new dependencies or business systems were added.

## Verification

- **Build and offline.** `npm run typecheck`, `npm run lint`, `npm run build`, `npm run offline`, `npm test` and `npm run test:offline` passed. Regenerating from the final build produced the same 391,314-byte `Open-Neon.html`. Keep it beside `public/`.
- **Regression.** Chromium 151.0.7922.34 tested 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px, plus short and landscape checks including 320 × 568, 640 × 360 and 844 × 390. All 17 sections remained in order. All images decoded. No horizontal page overflow or unexpected browser errors. The [11 prior fixes](NEON-004-IMPROVEMENT-BACKLOG.md) and rapid dialog reopening passed on both targets. Added assertions for compact controls and hero opacity.
- **Accessibility.** Axe found zero violations in the two initial HTTP layouts and ten additional checks covering the menu, enquiry selection, validation, filter focus and selection, dialog, disclosure, footer, recovery and retry. Pausing the original hero animation at 0 and 175 ms reproduced low contrast. The final first frame, midpoint and settled state all passed. Keyboard, pointer, emulated touch and reduced motion passed the existing checks.
- **Image transfer.** Two uncached production loads at each size, measured before scrolling 1.4 seconds after fonts settled. Mobile at 360 × 740 held at two WebPs and 462,174 bytes. Desktop at 1440 × 900 held at six and 1,060,904 bytes. Both deltas were zero.

## Checkpoints and remaining review

`01b6651` baseline → `86a7c0e` landscape controls and hero contrast → `bf146f9` catalogue, copy and typography → `9298853` enquiry and footer alignment with compact-layout tests.

**Recommendation.** Proceed to final acceptance review. [Manual checks](TESTING.md#manual-checks) remain for Safari, Firefox, physical phones, zoom and screen readers. Hosted CI has no result yet. Enquiries remain local and unencrypted. Review [Git email visibility](NEON-008-RELEASE-READINESS-REPORT.md#repository-and-assignment) before sharing history. The configured identity and prior commits were preserved. No publication, deployment, archive or submission was made.
