# NEON-009D · Navigation alignment

**Ready for local review.** At the reconstructed desktop viewport, the four links now reveal the requested content. Home and Global Network retain their original positions. The public site and the NEON-009A archive are unchanged.

## What changed

The sticky header already reserves 80 px through root scroll padding. The browser aligned each section’s outer edge there, leaving its full top padding (`7vw`, or 100.8 px at 1440 px wide) ahead of the content. That pushed the bottom product row, feedback, service list and Save button past the viewport edge.

[The stylesheet](../src/index.css) sets `scroll-margin-top` on just `#about`, `#products`, `#services` and `#contact` at widths of 960 px and above. It subtracts the existing section padding from the desired gap. About, Products and Contact use bounded gaps that allow more space on taller screens. Services keeps a 40 px gap. Normal scrolling, the header, mobile rules, fragment handling, motion preferences and the enquiry panel’s separate 20 px offset are unchanged.

## Matched captures

The four 2048 × 1280 references include browser chrome. The 80 px header and 40 px logo scale to about 114 and 57 image pixels. The visible page spans rows 124–1273. This implies roughly **1440 × 809 CSS px**. Chromium 151.0.7922.34 reported that exact inner viewport, device scale 1 and visual viewport scale 1 for both capture sets. The original browser’s exact settings are unknown. Both runs used the local production preview, reduced motion, loaded fonts, decoded photos and fresh form and filter state.

All values below are CSS pixels. The gap runs from the header’s lower edge to the first content box. The bottom position runs from the top of the viewport to the named item’s lower edge. The viewport ends at 809.

| Destination | Screenshots | Gap before → after | Bottom before → after | Comparison with the supplied image |
| --- | --- | ---: | ---: | --- |
| About Us | [Before](neon-009d/about-before.webp) · [After](neon-009d/about-after.webp) | 100.6 → 35.6 | Feedback heading 851.7 → 786.7 | Divider at 611, reference ≈611. Six benefits, feedback text and action fit. |
| Products | [Before](neon-009d/products-before.webp) · [After](neon-009d/products-after.webp) | 101.2 → 4.2 | Grid 893.1 → 796.1 | Photo rows start at 279 and 556, reference ≈279 and 556. All four filters, eight cards, names and arrows fit. |
| Services | [Before](neon-009d/services-before.webp) · [After](neon-009d/services-after.webp) | 100.5 → 40.5 | Preview and list 820.6 → 760.6 | Preview spans 254–761, reference ≈253–760. All five descriptions including Customs clearance fit. |
| Contact | [Before](neon-009d/contact-before.webp) · [After](neon-009d/contact-after.webp) | 101.0 → 31.0 | Save button 819.7 → 749.7 | Panel spans 111–790, reference ≈111–790. Five actions, seven fields and the whole button fit. |
| Home | [Before](neon-009d/home-before.webp) · [After](neon-009d/home-after.webp) | 0 → 0 | Hero 591.2 → 591.2 | Identical captures, scroll position 0. |
| Global Network | [Before](neon-009d/network-before.webp) · [After](neon-009d/network-after.webp) | 100.6 → 100.6 | Network 757.1 → 757.1 | Identical captures, scroll position 6182. |

## Responsive and regression checks

- **96 landings per build.** Tested all six links at 320 × 568, 360 × 740, 390 × 844, 430 × 932, 640 × 360, 768 × 1024, 844 × 390, 959 × 600, 960 × 640, 1024 × 768, 1280 × 720, 1280 × 800, 1366 × 768, 1440 × 809, 1440 × 900 and 1920 × 1080. The 53 measured boxes per viewport retained their document positions and dimensions. No horizontal overflow, clipped controls or unintended overlaps were observed. All mobile menu landings and both unchanged destinations matched the baseline.
- **Short screens.** The four targets fit at 1280 × 800, 1366 × 768, both 1440 sizes and 1920 × 1080. At 1280 × 720 the last product row needs another 12 px of scrolling and feedback needs 44 px. The six benefits, service list and Save button fit. Narrower layouts retain natural scrolling.
- **Commands passed.** `npm run typecheck`, `npm run lint`, `npm run build`, `npm test`, `npm run offline`, `npm run test:offline` and `npm audit` completed successfully. The audit reported zero vulnerabilities. Both Chromium suites passed with no unexpected browser or console errors. The [homepage tests](../tests/homepage.mjs) check the actual desktop content gaps and visibility at both 1440 heights, retaining the 2 px alignment tolerance.
- **Navigation.** Direct fragments, reloads, active links, history, repeated clicks after manual scrolling, rapid switches from both directions, keyboard focus, pointer input, menu dismissal, normal and reduced motion, draft retention and enquiry handoffs passed. All 17 sections and [11 previous corrections](NEON-004-IMPROVEMENT-BACKLOG.md) passed, including filtering, service discovery, dialog reopening, validation and storage checks. Axe found zero violations on the initial HTTP page at 390 and 1440 px.
- **Rendering and size.** Regenerated [desktop](neon-008b/desktop-full.webp) and [mobile](neon-008b/mobile-full.webp) homepage captures matched the existing files byte for byte. All 16 WebPs, both fonts and the JavaScript bundle were unchanged. CSS grew by 312 bytes, 76 bytes compressed with gzip. Initial WebP transfer remained 462,174 bytes at 360 × 740 and 1,060,904 bytes at 1440 × 900.

## Git and review boundary

The original project on `main` started clean at `28f6fd1` with 31 commits. `88073c9` changes only `src/index.css` and `tests/homepage.mjs`. The documentation commit adds this report, the 12 linked captures under `docs/neon-009d/` and updates `PROJECT_STATUS.md` and `docs/README.md`. Final local state is a clean tree, 33 commits, two ahead of the recorded `origin/main`. History and Git identity were preserved.

Verification used Chromium. Native Safari, Firefox, physical devices, native browser zoom and VoiceOver remain unverified. Hosted CI has not run for these local commits. Review the matched captures and local preview before authorizing a push or Netlify update. No push, deployment or submission occurred.
