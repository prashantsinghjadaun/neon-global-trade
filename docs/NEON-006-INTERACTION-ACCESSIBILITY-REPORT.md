# NEON-006 · Interaction and accessibility

**4 of 4 assigned P2 findings closed.** Work started on clean `main` at `cf837e2`. The three [NEON-005 fixes](NEON-005-FUNCTIONAL-RELIABILITY-REPORT.md) still pass. Each change below includes a regression test that failed on the original behaviour and runs through `tests/homepage.mjs`.

## Findings and corrections

### N4-04 · Dialog dismissal · Fixed in `b5ccb84`

The absolutely positioned Close button scrolled out of the native dialog. The category and 44 × 44 px **Close details** button now share a sticky header with its own space above the scrolling content. In the warehouse dialog at 320 × 568, the button's top edge finished at **31 px** instead of −74 px. At 640 × 360 it finished at **22 px** instead of −184 px.

Service and product tests verified reachability at the start, middle and end, background scroll lock, reopening at the top and focus return after button, Escape and backdrop dismissal.

`src/components/Catalogue.tsx` · `src/styles/catalogue.css` · `tests/dialogs.mjs`

### N4-05 · Supply-chain details · Fixed in `f693d74`

Stage selection updated a panel below the fold. Phones and short tablet layouts now offer a **Details** link beside or below the selected stage. Selection preserves scroll position, focus and node coordinates. Tab reaches the link and Enter moves focus to the named, polite live region. The desktop diagram stays unchanged.

All eight stage names, descriptions and records matched. At 320 × 568 the stage-two panel started at y=573 and reached y=76 on explicit navigation. At 640 × 360 the destination was y=82. Touch emulation also passed with reduced and normal motion.

`src/components/Operations.tsx` · `src/styles/operations.css` · `tests/chain.mjs`

### N4-06 · Form error descriptions · Fixed in `ec87f57`

Nested errors entered the accessible name and repeated in the description. Explicit labels now reference control IDs. Sibling errors supply the description only while invalid. The Chromium accessibility tree showed stable names for all seven fields and one description per invalid field. Empty submission, first-error focus, invalid email, correction, keyboard-only save and deletion passed. The mobile error screenshot matched the baseline byte for byte.

`src/components/Contact.tsx` · `src/styles/contact.css` · `tests/labels.mjs`

### N4-08 · Mixed input · Fixed in `4013b61`

Pointer entry previously replaced the focused service preview. Independent hover and focus selectors highlighted two map labels. Visible keyboard focus now takes priority within each component. Hover resumes when that focus leaves, and direct activation selects the clicked item.

With Air focused and Land hovered, Enter opened Air and Escape returned focus to Air. Clicking Land then opened Land. Buyer stayed the sole highlight during Supplier hover. All three enquiry types, pointer re-entry, touch and both motion preferences passed.

`src/components/Catalogue.tsx` · `src/styles/network.css` · `tests/mixed-input.mjs`

## Browser evidence

| State | Before | After |
| --- | --- | --- |
| Scrolled warehouse · 320 × 568 | [Original](neon-006/before-service-320.webp) | [Corrected](neon-006/after-service-320.webp) · [Product in landscape](neon-006/after-product-640.webp) |
| Stage two · 320 × 568 | [Original](neon-006/before-chain-320.webp) | [Shortcut](neon-006/after-chain-320.webp) |
| Stage two · 640 × 360 | [Original](neon-006/before-chain-640.webp) | [Shortcut](neon-006/after-chain-640.webp) · [Destination](neon-006/after-detail-640.webp) |
| Form errors · 390 × 844 | Same rendering | [Inline errors](neon-006/contact-errors-390.webp) |
| Air focused, Land hovered · 1440 × 900 | [Original](neon-006/before-service-1440.webp) | [Corrected](neon-006/after-service-1440.webp) |
| Buyer focused, Supplier hovered · 1440 × 900 | [Original](neon-006/before-network-1440.webp) | [Corrected](neon-006/after-network-1440.webp) |

The original Air/Land screenshot was recaptured from `cf837e2` after the truck photograph decoded.

## Final checks

- **Build passed.** `npm run typecheck`, `npm run lint`, `npm run build` and `npm run offline` succeeded. Repeating the export reproduced the 385,676-byte `Open-Neon.html` exactly. It uses adjacent `public/` assets.
- **Production and offline passed.** `npm test` ran against Vite preview and again with `BASE_URL="file://$PWD/Open-Neon.html"`. Both covered 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. Dialog and stage checks also ran at 320 × 568, 390 × 844, 640 × 360, 844 × 390 and 1440 × 900.
- **Regression passed.** All 17 sections, navigation, fragments, history, catalogue, enquiry handoffs, cross-tab deletion, draft retention, Enter validation and control contrast passed. No horizontal overflow, page errors or console errors were recorded.
- **Accessibility.** Axe reported zero violations across 15 production HTTP states. These included initial views, menu, dialogs, validation errors, scrolled dialogs, stage shortcuts and their destinations.
- **Images.** All 16 WebPs decoded. Two cache-disabled runs per size matched the baseline before scrolling, 1.4 seconds after fonts loaded. Two images transferred 462,174 bytes at 360 × 740 and six transferred 1,060,904 bytes at 1440 × 900. Photos, logo and dependencies are unchanged.

## Limits and priorities

Verification used Playwright Chromium 151.0.7922.34 and emulated touch. Accessibility-tree and axe checks cannot establish screen-reader behaviour. No physical device, screen reader or other browser was tested. Offline storage sharing depends on the browser.

The [remaining backlog](NEON-004-IMPROVEMENT-BACKLOG.md) has two P2 and two P3 findings. For NEON-007, prioritise safe recovery of malformed storage (N4-07) and failed hero images (N4-09), followed by menu state on resize (N4-10) and logo hit areas (N4-11). All four remain untouched.
