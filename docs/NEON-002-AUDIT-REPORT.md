# NEON-002 · Corporate homepage audit

**19 December 2026 · Prashant Singh · Klanvision internship**  
**89/100 · 17/17 sections present · No critical submission blockers**

## Executive summary

Keep the visual identity and the homepage architecture. The biggest risk is losing a visitor’s intended destination or shipment details. A fresh link to Global Network opens at Home, one quote path can retain an old route, and selecting a product can discard cargo information. Fix those behaviours and email validation before submission.

The running Vite process on `localhost:5173` was serving `outputs/neon-global-trade 2`. All 55 delivered files matched the original NEON-001 ZIP byte for byte before the audit. The review compared the rendered site, source and Klanvision assignment directly. No fixes were applied.

## Weighted evaluation

| Criterion | Score | Evidence |
|---|---:|---|
| Assignment compliance | 24/25 | All sections in order. Packaging standards are implicit. Specific operating promises need confirmation. |
| UI/UX quality | 23/25 | Strong photography, typography, spacing and clear freight controls. Repeated feature grids and broad promises weaken the About section. |
| Functional correctness | 16/20 | Routine journeys work. Direct links, route handoff and malformed email tests exposed failures. |
| Responsive design | 9/10 | No overflow at six widths. Five stacked contact shortcuts delay access to the form on small phones. |
| Code quality | 9/10 | Clear typed components and data modules. Storing cargo in display text makes state fragile. |
| Performance and accessibility | 4/5 | Local assets, accessible dialogs and successful automated checks. Inactive slide images load early. |
| Submission readiness | 4/5 | Build, tests, screenshots and setup guide are present. Submission through a dedicated GitHub repository remains pending. |
| **Total** | **89/100** | **Ready for a focused correction pass.** |

## Assignment verification

| Section | Observed implementation |
|---|---|
| 01 · Header | Original mark, six links, sticky navigation, mobile menu and enquiry action. Active-state exceptions below. |
| 02 · Hero | Trade introduction, export/import/logistics highlights, three freight slides, two CTAs and route panel. |
| 03 · Services | Sea, air, land, warehousing/distribution and customs, each with a detail dialog. |
| 04 · Products | All six specified categories plus packaging and automotive parts. Each opens a sourcing guide. |
| 05 · Procurement | Sourcing, supplier identification, purchasing, price negotiation, coordination and bulk orders. |
| 06 · Procurement network | Supplier checks, competitive comparisons across categories and written coordination. |
| 07 · Documentation | Invoice, packing list, origin certificate, transport documents and import/export guidance. |
| 08 · Customs | Broker coordination, regulations, HS classification, duties, taxes and compliance records. |
| 09 · Quality | Supplier and product checks, specifications, inspection and records. Packaging checks lack explicit acceptance criteria. |
| 10 · Supply chain | Eight ordered stages from sourcing to delivery coordination. |
| 11 · Business timeline | Six distinct steps from enquiry to follow-up, consistently branded Neon. |
| 12 · Warehousing | Receiving, inventory, storage, distribution and carrier tracking updates. |
| 13 · Network | Buyer, supplier and partnership paths preselect the correct enquiry type. |
| 14 · About | All six business principles covered. Qualify unsupported promises below. |
| 15 · Trust | Honest feedback process and explicit absence of verified testimonials. No invented reviews, certifications, client logos or shipment figures found. |
| 16 · Enquiry | Quote, partner, import, export and contact options. Seven fields, local confirmation, export and deletion. No external delivery. |
| 17 · Footer | Brand, description, shortcuts, products, services, enquiry, copyright and back to top. |

## Confirmed defects and priorities

### P0 · Critical

None found. The page runs independently and stays within the homepage-only brief. Repository submission is a separate handoff step.

### P1 · Correct before submission

**1. Restore direct links and correct section ownership · Medium**  
`src/App.tsx`, `src/components/Layout.tsx:12–26`, `Operations.tsx:79–139`

Opening or reloading `/#network` left the viewport at scroll position 0 with Home selected. This reproduced on desktop and mobile, including the production build and offline preview. Clicking Global Network after render worked and positioned the section 82 px below the desktop viewport top. Manually returning to the top also leaves the old hash, so the screenshot alone cannot distinguish the causes. Direct visits to `#products` and `#contact` failed in development too.

Resolve a valid initial fragment after React mounts and align it below the sticky header. Keep highlighting based on the visible section. Mark documentation, customs and quality as Services so Products stops remaining active there. This makes shared links reliable without changing browser history on every scroll.

**2. Preserve shipment details across actions · Medium**  
`src/components/Hero.tsx:25–55,181–193`, `Contact.tsx:39–51`, `src/data/trade.ts:51–52`

Start an Oslo–Tokyo enquiry, change the panel to Hanoi–Delhi and click **Request a Quote**. The contact panel still shows Oslo–Tokyo. On a fresh attempt that button ignores filled locations. Separately, choose **Fragile goods**, start an enquiry, then select **Textiles & garments**. The exported JSON retains the route but loses the cargo type.

Give both quote actions one current route draft. Keep cargo in a typed field separate from the product title. Allow a general quote with empty locations and validate a started route. This prevents stale or incomplete requests while preserving user-entered notes.

**3. Reject malformed mailboxes · Low**  
`src/data/enquiry.ts:37–48`, `src/components/Contact.tsx:63–72,195`

The browser reported a type mismatch for `a,b@example.com`, yet the form saved it. Include the email input’s native validity result in the custom error flow. Retain the existing inline explanation and first-error focus. Invalid submissions must leave storage unchanged.

### P2 · Optional professional polish

| File | Observation and recommended improvement | Benefit | Effort |
|---|---|---|---|
| `src/data/operations.ts:104,150,175` | Specify agreed packing and label criteria. Replace unconfirmed universal promises such as a named contact on every order with a concrete example of a purchase handover. | Stronger credibility and clearer quality coverage. | Low |
| `src/styles/contact.css:213–235`, `Contact.tsx:142–159` | At 360 × 740, Contact places the first field at y≈760. Business Enquiry reaches it at y≈283. Compact the five mobile shortcuts or move them below the form. | Faster first input without changing the hero. | Low |
| `Hero.tsx:158–167`, `Catalogue.tsx` | Both inactive hero files loaded before interaction at 360 px, totalling 390,500 bytes. Consider smaller responsive sources for phones and service thumbnails. | Lower transfer on mobile. Measure again before adding loading logic. | Medium |
| `Contact.tsx:57–88,171–176,228–255` | Names, email and messages persist in plain browser storage and downloaded JSON. Add a sample-data reminder and deletion guidance for shared devices. | Reduces exposure while retaining the requested demo. | Low |

## Verification and strengths to preserve

- TypeScript, ESLint and an in-memory Vite production build passed. The existing Playwright suite passed against the running server at 360, 390, 768, 1024, 1280 and 1440 px. No missing images, horizontal overflow or console errors appeared in the suite.
- Chromium checks covered slide controls, mode selection, route reversal, all 13 catalogue dialogs, enquiry shortcuts, invalid submissions, blocked storage, saving, JSON download and deletion. Escape returned focus to the menu button and product card. Initial axe checks reported no violations at 390 and 1440 px. Lighthouse was unavailable. Safari, Firefox and screen readers remain unverified.
- Keep the ship composition, mobile crop, wordmark, typography, native dialogs, distinct logistics diagram and customer timeline. Preserve the 16 local WebP images, local fonts, reduced-motion support and honest feedback treatment. The title, description, favicon and Open Graph metadata are present.
- The architecture is reasonable to explain in an interview. Follow one selection from the catalogue through the shared enquiry callback to the contact form and local save. Explain why typed cargo should survive a product change. The existing React components, data modules and CSS files are sufficient.

## NEON-003 roadmap

1. Extend `tests/homepage.mjs` with fresh-fragment visits, reloads, active-link checks, edited routes, cargo retention in downloaded JSON and malformed email rejection. Existing tests mainly navigate after render.
2. Correct the three P1 behaviours and rerun the suite with normal and reduced motion. Review the mobile form and copy changes separately.
3. Recheck the clean build, then prepare the dedicated GitHub repository and submit its URL when authorised. Preserve the original NEON-001 archive.
