# NEON-005 · Functional reliability and accessibility

**3 of 3 P1 findings closed.** All 17 sections passed the production and offline checks. Work started on clean `main` at the NEON-004 audit commit `d053386`, following implementation baseline `6aba6e4`. Each fix includes its regression tests in `tests/homepage.mjs`.

## Corrections and regression evidence

### N4-01 · Saved enquiries across tabs · Fixed in `5a6c2be`

The second tab kept its initial list and a download link containing the deleted JSON. Before the fix, the two-page test timed out waiting for that list to disappear.

`src/components/Contact.tsx` now reads storage on mount, storage events, window focus and return to visibility. It removes listeners on unmount and ties confirmation to the saved record. A download button rechecks the record before creating a link. Failed reads hide unverified exports and leave stored bytes alone. `src/styles/contact.css` preserves the button layout.

**Passed** · Two pages in one browser context shared saves and deletions in both directions. The stale row, download and obsolete confirmation disappeared. Unrelated draft text survived. Tests also covered missed events by simulating focus and visibility changes, deletion immediately before export, blocked reads, blocked writes with retry, malformed JSON preservation and single-tab save, JSON equality and deletion.

### N4-02 · Enter and route validation · Fixed in `a59d79d`

The external Request a quote button was first in form submission order. With empty locations, Enter invoked the general quote exception and cleared the prepared route. In `src/components/Hero.tsx`, Start enquiry is now the only submit button. Request a quote is a separate button that explicitly requests the exception. Both paths use the current route form values.

**Passed** · At 390 and 1440 px, Enter from each location and a click on Start enquiry followed the same validation for empty, one-sided, identical, valid and edited locations. Invalid submissions focused the first error and retained the prepared shipment. Explicit keyboard quotes, reversal, mode, cargo, notes and contact prefilling passed.

### N4-03 · Control and selection contrast · Fixed in `5aa865f`

Pale borders and the bright brand orange fell below 3:1 on light surfaces. `src/index.css` adds a shared control border (`#898680`) and indicator (`#d94c07`). The bright `#ff6b15` remains on brand accents and primary actions. Under `src/styles/`, `hero.css` and `contact.css` distinguish hover, focus, invalid and selected states. `header.css` reserves the marker for the current link and shows a vertical bar on mobile. `catalogue.css` strengthens service and filter indicators.

**Calculated contrast** · `tests/contrast.mjs` checks visible controls using computed sRGB colours and relative luminance at 320, 390 and 1440 px. The before and after captures used the same Chromium viewports and reduced motion. The 51 paired samples showed no changes in element dimensions or border thickness.

| Boundary or indicator | Adjacent surface | Before | After |
| --- | --- | ---: | ---: |
| Contact inputs, select and message | White | 2.35:1 | **3.63:1** |
| Route fields and swap button | Warm `#f7f6f2` | 1.63:1 | **3.36:1** |
| Route fields and swap button | White interior | 1.76:1 | **3.63:1** |
| Transport, filters and desktop enquiry shortcut | Warm | 2.64:1 | **3.89:1** |
| Desktop current link and mobile filter interior | White | 2.85:1 | **4.21:1** |
| Mobile current-link marker | White | Hidden | **4.21:1** |
| Route focus border / invalid border | Warm | 5.24:1 / 5.96:1 | 5.24:1 / 5.96:1 |
| Contact focus outline / invalid border | White | 5.66:1 / 6.45:1 | 5.66:1 / 6.45:1 |

| Screenshot | Original | Updated |
| --- | --- | --- |
| Route · 320 px | [Before](neon-005/before-route-320.webp) | [After](neon-005/after-route-320.webp) |
| Route errors · 390 px | [Before](neon-005/before-errors-390.webp) | [After](neon-005/after-errors-390.webp) |
| Contact · 390 px | [Before](neon-005/before-contact-390.webp) | [After](neon-005/after-contact-390.webp) |
| Route and navigation · 1440 px | [Before](neon-005/before-route-1440.webp) | [After](neon-005/after-route-1440.webp) |
| Product filters · 1440 px | [Before](neon-005/before-products-1440.webp) | [After](neon-005/after-products-1440.webp) |
| Contact focus · 1440 px | [Before](neon-005/before-focus-1440.webp) | [After](neon-005/after-focus-1440.webp) |

## Verification

Node 24.11.1 · Vite 7.3.8 · Playwright Chromium 151.0.7922.34

| Check | Result |
| --- | --- |
| Build and offline preview | `npm run typecheck`, `npm run lint`, `npm run build` and `npm run offline` passed. Repeating the export produced the same 383,596-byte `Open-Neon.html`. Keep it beside `public/`. Git ignores the generated preview. |
| Browser regression | `npm test` passed on production HTTP and with `BASE_URL="file://$PWD/Open-Neon.html"` at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. No horizontal overflow, missing anchors, clipped controls, page errors or console errors. |
| Existing journeys | Fragments, history, menu, slides, five service and eight product dialogs, filters, enquiry handoffs, eight logistics stages, network highlights and reduced motion passed their scripted checks. |
| Automated accessibility | Axe found zero violations in nine HTTP states. These covered the initial page, a product dialog, a service dialog and both forms showing errors at 390 and 1440 px, plus the open mobile menu at 390 px. The ratios above were calculated separately. |
| Imagery | All 16 WebPs decoded. Two cache-disabled runs per viewport matched the baseline 1.4 seconds after fonts loaded, before scrolling. At 360 × 740 two images transferred 462,174 bytes. At 1440 × 900 six transferred 1,060,904 bytes. The mark, photos, manifest and lockfile are unchanged. |

## Limits and remaining work

The enquiry demo uses unencrypted browser storage. Deletion cannot recall downloaded files. Both tabs shared the same offline file in this Chromium run. Other browsers may restrict or isolate `file://` storage. The checks cover Chromium, with no physical-device, screen-reader or cross-browser verification. All requested local checks ran.

The [backlog](NEON-004-IMPROVEMENT-BACKLOG.md) retains **six P2 and two P3** findings. For NEON-006, prioritise reachable dialog dismissal (N4-04) and visible stage details (N4-05) on short screens, then repeated error labels (N4-06) and keyboard versus pointer previews (N4-08). Malformed-data recovery (N4-07), failed hero images (N4-09), menu state after resizing (N4-10) and logo hit areas (N4-11) remain open. No later-phase work began.
