# NEON-003 · Professional refinement report

**96/100, up from 89/100** · **3/3 P1 corrections** · **4/4 P2 improvements** · **17/17 sections retained**

The homepage passed the expanded Chromium suite on the development server, production preview and offline page. No critical defects surfaced in the tested journeys. The changes follow the [NEON-002 audit](NEON-002-AUDIT-REPORT.md) and retain the existing wordmark, hero composition, typography, photography and section order.

## P1 corrections

| Finding | Change and verification |
| --- | --- |
| A · Direct links and navigation | Valid fragments now align after React mounts and fonts settle. Fresh visits and reloads of `#network`, `#products` and `#contact` reached the intended section below the sticky header. Back and Forward restored the correct destinations. Documentation, customs and quality highlight Services. Manual scrolling left the URL and history length unchanged. |
| B · Shipment details | Both quote buttons submit the current route draft. Request a Quote accepts empty locations for a general quote. Start Enquiry requires two different locations. After Oslo–Tokyo was edited to Hanoi–Delhi, the second quote used Hanoi–Delhi. Selecting Textiles & garments and switching to Import retained air transport, Fragile goods and the product category. Notes survived the handoff. The downloaded JSON matched the stored record, including separate `cargoType` and `productCategory` fields. |
| C · Email validation | Native email validity now complements the custom checks. The form rejected `a,b@example.com`, `buyer@-.com`, `a..b@example.com` and `buyer@local`. Inline errors and first-invalid-field focus worked. Invalid saves left both empty and populated storage unchanged. A valid plus-address saved successfully. |

The active navigation link follows the visible content. If a visitor manually scrolls back to Home after opening `#network`, the original fragment remains in the address bar by design.

## P2 improvements

| Finding | Result |
| --- | --- |
| A · Corporate credibility | Inspection guidance now connects the approved specification and acceptance criteria to padding, carton quantities, labels and inspection photos. Practical examples of sample approval, sailing changes and carrier handover replace broad promises. |
| B · Mobile contact | Five shortcuts now fit into two rows on phones. At 360 × 740, the first input moved from about 760 px to 548 px below the viewport top. The full input is visible immediately. The desktop contact layout remains unchanged. |
| C · Image loading | The current hero photo stays visible until the next requested image loads. Catalogue grids request photos within 240 px of the viewport. All 16 original WebP files remain unchanged. Slide height stayed stable during the tested transitions. |
| D · Local privacy | The form asks reviewers to use sample data, explains that enquiries stay in the current browser and reminds shared-device users to delete saved entries. The confirmation repeats the deletion guidance. No new personal fields or external submission were added. |

### Initial image transfer

| Production viewport | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| 360 × 740 | 1,343,056 bytes · 14 requests | 462,174 bytes · 2 requests | 65.6% |
| 1440 × 900 | 1,343,056 bytes · 14 requests | 1,060,904 bytes · 6 requests | 21.0% |

Chromium resource timing measurements used a local Vite production preview, disabled cache and no scrolling. The totals sum WebP `transferSize` 1.4 seconds after fonts were ready. A repeat run on the final build reproduced both results. Desktop still requests shared freight photos early because the service cards are close to the viewport. These figures describe initial image requests only. Scrolling or selecting a slide can load the remaining files.

## Verification record

- **Build** · `npm run typecheck`, `npm run lint`, `npm run build` and `npm run offline` passed. The regenerated `Open-Neon.html` matched a fresh in-memory export of the current build, including embedded fonts and rewritten local paths.
- **Browser tests** · `npm test` passed against the production preview. The same suite passed with `BASE_URL` targeting localhost and the offline file. Layout checks covered 320, 360, 390, 768, 1024, 1280 and 1440 px, all 17 sections, image decoding, anchor targets and horizontal overflow.
- **Interactions** · Checks covered normal and reduced motion, navigation history, mobile menu, Escape dismissal, all 13 catalogue dialogs, route validation, enquiry switching, blocked storage and retry, JSON contents and deletion. The suite reported no browser errors. Automated axe checks reported no violations on the tested HTTP views at 390 and 1440 px.

## Evaluation using the NEON-002 rubric

| Criterion | Maximum | Before | After | Basis |
| --- | ---: | ---: | ---: | --- |
| Assignment compliance | 25 | 24 | 25 | All sections retained, packaging criteria clarified and unsupported commitments removed. |
| UI/UX | 25 | 23 | 24 | Faster form access and clearer shipment context. Some feature grids remain visually similar. |
| Functional correctness | 20 | 16 | 20 | All three audited defects passed targeted regression tests. |
| Responsive design | 10 | 9 | 10 | First input visible on small phones, with seven widths checked. |
| Code quality | 10 | 9 | 9 | Typed cargo and shared route handling reduce duplication. Contact still coordinates several related state values. |
| Performance and accessibility | 5 | 4 | 4 | Lower initial transfer and passing axe checks. Desktop still loads some shared images early. |
| Submission readiness | 5 | 4 | 4 | Local source, tests, documentation and preview are ready. Repository submission remains pending. |
| **Total** | **100** | **89** | **96** | **Seven-point improvement** |

This is an engineering self-assessment using the prior weights. It does not represent a Klanvision grade or a Lighthouse score.

## Files and handoff

The local baseline is `a8037e1` in **neon-global-trade 2**. Changes relative to that baseline are grouped below.

- **Components** · `src/components/Catalogue.tsx`, `Contact.tsx`, `Hero.tsx`, `Layout.tsx` and `Operations.tsx`.
- **Data and styles** · `src/data/enquiry.ts`, `src/data/operations.ts`, `src/data/trade.ts`, `src/styles/catalogue.css` and `src/styles/contact.css`.
- **Tests and documentation** · `tests/homepage.mjs`, `README.md`, `PROJECT_STATUS.md`, `REQUIREMENTS_CHECKLIST.md` and this report.
- **Generated outputs** · `dist/` and `Open-Neon.html` were rebuilt locally. Both remain ignored by Git.

**Remaining limits.** Browser coverage was Chromium only. Automated checks cannot establish screen-reader usability. Enquiries are unencrypted local demonstrations. Downloaded JSON remains on disk after browser entries are deleted.

**Recommended NEON-004.** Check Safari, Firefox and screen-reader navigation. Review the final diff and prepare the dedicated GitHub handoff when authorised. No remote was created, no code was pushed or deployed, and no submission or new ZIP was made. The NEON-001 archive and backup directories were left untouched.
