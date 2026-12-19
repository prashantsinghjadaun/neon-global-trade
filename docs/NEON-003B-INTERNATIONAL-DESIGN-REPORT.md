# NEON-003B · International corporate design

**Complete locally.** Neon now uses a white and orange identity with charcoal typography across all 17 homepage sections. The earlier NEON-003 implementation is preserved at local Git checkpoint `7005f1d`. This work stayed in the existing project. The original ZIP and backups remain untouched.

## Before and after

These Chromium screenshots use the same viewport sizes, sea freight selection and reduced motion setting on both versions. They show the first viewport at the dimensions listed. The images are linked at their captured resolution.

| View | NEON-003 | NEON-003B |
| --- | --- | --- |
| Desktop · 1440 × 900 | [Before](before-desktop.webp) | [After](desktop.webp) |
| Mobile · 390 × 1036 | [Before](before-mobile.webp) | [After](mobile.webp) |
| Laptop · 1280 × 720 | | [Sea](laptop.webp) · [Air](air.webp) · [Road](road.webp) |

![Neon desktop homepage with the ship, orange headline and route controls](desktop.webp)

At 1440 × 900 the bottom of the enquiry panel moved from about 815 px to 762 px. At 1280 × 720 the full route controls fit above the fold. On phones the photograph sits below the introduction. The route form follows in one column, so smaller screens require scrolling to complete it.

## Company feedback and design choices

White carries the header, introduction, service directory and editorial content. Warm neutrals separate the product catalogue, trade paperwork, buyer network and contact form. Charcoal gives the logistics diagram and footer a distinct place in the page.

| Design element | Application |
| --- | --- |
| Identity | The original angled N uses two orange tones. The same SVG appears in the header, footer and favicon. Its angle repeats along the desktop photograph. |
| Colour | Charcoal `#171716` for primary type and dark buttons, grey `#565550` for supporting text, white and `#f7f6f2` backgrounds. Bright orange `#ff6b15` carries dark text on primary actions. Deep orange `#b83d05` identifies active text and focus. The large headline uses `#e95209`. |
| Type and layout | Locally hosted Manrope headings and Inter body text, a content width capped at 1320 px, small corner radii and fine dividers. The introduction has a white text area to keep type independent of image contrast. |
| Interaction | Manual slide changes, active navigation underlines, keyboard previews, dialog entrances and a single route trace on hover or focus. CSS disables motion under the reduced motion preference and preserves the selected state. |

**Benchmark review.** Early route planning informed the placement of the enquiry form. [Maersk](https://www.maersk.com/). Transport-specific service discovery informed the five-row directory. [DHL Global Forwarding](https://www.dhl.com/us-en/home/global-forwarding.html). Direct paths from service information to quoting informed the detail actions. [UPS Supply Chain Solutions](https://www.ups.com/us/en/supplychain/home). Neon uses its own imagery, copy and layout.

## What changed across the 17 sections

| Sections | Visitor experience |
| --- | --- |
| 01–02 · Header and freight | Sticky navigation leads to six destinations. Sea, air and land synchronise the photo, headline, radio selection, quote topic and port, airport or address hints. Origin and destination stay labelled after entry. Either quote action reads the current draft. |
| 03 · [Services](services.webp) | Hover or focus a service to see its photograph. On smaller screens a thumbnail sits beside each row. Each of the five dialogs explains the shipment details needed for a quote. |
| 04 · [Portfolio](portfolio.webp) and [mobile dialog](product-detail.webp) | All eight categories appear initially. Materials, Equipment and Finished goods narrow the list to two, three and three categories. Each detail view supplies a sourcing checklist and an enquiry action. Closing it retains the filter. |
| 05–06 · Procurement | Fabric samples illustrate the purchasing brief. A numbered list covers supplier search, samples, negotiation and bulk orders. A separate comparison strip explains supplier verification, sourcing across categories and communication. |
| 07–09 · Documents, customs and quality | Five expandable document checks sit beside broker and customs guidance. The inspection feature covers specifications, acceptance criteria, packaging, exceptions and photographic records. |
| 10 · [Supply chain](supply-chain.webp) and [phone layout](supply-chain-mobile.webp) | Eight connected buttons describe the operational stages. Choosing a stage updates a live detail area with the work and a typical record, such as a booking confirmation. The route runs vertically on phones. |
| 11–12 · [Order timeline and warehousing](timeline.webp) | A separate six-step timeline explains the customer's role from initial enquiry to follow-up. The adjacent warehouse feature covers stock, storage, dispatch and shipment updates. |
| 13 · [Global network](network.webp) | Buyer, supplier and partnership actions highlight the corresponding node and route on an original SVG overlay. The caption explicitly identifies the paths as illustrative. The map makes no claims about offices or verified coverage. |
| 14–15 · About and feedback | Concrete examples cover sample approval, sailing changes and carrier handover. The feedback invitation explains review checks and permission. It discloses the absence of verified reviews. |
| 16–17 · [Enquiry](enquiry.webp) and footer | Five shortcuts lead to one validated form. The shared-device notice, confirmation and saved entries explain where data goes. Footer links reopen the relevant service or product enquiry and provide a return to the top. |

## Verification

The final runs used Node.js 24.11.1, Vite 7.3.8 and Playwright Chromium 151.0.7922.34. React, TypeScript, Tailwind and the existing package lock are unchanged. The design adds no dependencies, remote fonts, image requests to third parties or backend.

| Check | Observed result |
| --- | --- |
| `npm run typecheck`, `npm run lint`, `npm run build` | Passed. Vite reported 76.85 kB of JavaScript and 10.04 kB of CSS after gzip. |
| `npm run offline` | Passed. The regenerated `Open-Neon.html` contains the built JavaScript, CSS and both fonts. The 16 image files matched the source files byte for byte. Keep the adjacent `public/` folder with the preview. |
| `npm test` | Passed against the production preview. The same suite passed with `BASE_URL` pointing to a fresh Vite development server and to the offline file. |
| Layout | All three runs covered 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. The suite found sections 01 through 17 in order, 16 distinct decodable WebPs, valid anchor targets, no horizontal page overflow, no clipped headings or buttons and no browser errors. |
| New behaviour | At 390 and 1440 px the suite checked mode hints, service focus, all filter counts and category membership, dialog dismissal, all eight stage records, six timeline steps and keyboard network highlights. It also checked desktop hover and the normal and reduced motion route states. |
| Accessibility | Axe reported zero violations on the tested initial HTTP views at 390 and 1440 px. Additional production scans at both widths passed with a product dialog open, a service dialog open and validation errors visible in both forms. The open 390 px menu also passed. |

**Visual QA.** Browser inspection covered the header, photo crops, controls, product gallery, dialogs, operational sections, network, enquiry and footer. The tablet ship crop was adjusted to retain the bow. An additional 51-width layout sweep exposed a truncated cargo hint near 960 px. The shorter hint and full-field picker passed the repeat sweep. The phone process view was compacted while retaining 44 px stage targets.

### NEON-003 regression status

| Prior issue | Status and evidence |
| --- | --- |
| P1 · Navigation | Passed. Initial fragments, reloads, sticky offsets, Back and Forward and active navigation ownership were exercised. Manual scrolling changed the active section without adding history entries. |
| P1 · Quote state | Passed. Mode selection, empty and invalid routes, edited locations, reversal and both quote paths worked. Cargo, product category and user notes survived the product handoff independently. |
| P1 · Email and storage | Passed. Native and custom checks rejected the four malformed test addresses. Invalid saves left empty and populated storage unchanged. A blocked write retained the draft for retry. Saved and downloaded JSON matched, and deletion cleared the last entry. |
| P2 · Business credibility | Retained. Copy includes concrete checks and handovers without invented reviews, statistics, certifications or contact details. |
| P2 · Mobile contact | Passed. Five shortcuts and the first full field were visible on the tested small contact views, including 320 × 740 and 360 × 740. |
| P2 · Image loading | Passed. The previous slide stays visible while a new photo loads. The two catalogue grids start loading within 160 px of the viewport. Slide height remained stable under repeated changes at 390 and 1440 px. |
| P2 · Privacy | Retained. The page requests sample details and explains local storage, external delivery and deletion on shared devices. |

### Initial image transfer

| Viewport | [NEON-003 measurement](NEON-003-REFINEMENT-REPORT.md) | NEON-003B run 1 | NEON-003B run 2 |
| --- | ---: | ---: | ---: |
| 360 × 740 | 462,174 bytes · 2 requests | 462,174 bytes · 2 requests | 462,174 bytes · 2 requests |
| 1440 × 900 | 1,060,904 bytes · 6 requests | 1,060,904 bytes · 6 requests | 1,060,904 bytes · 6 requests |

Each run used the local production preview with the Chromium cache disabled and no scrolling. Measurements sum WebP resource timing `transferSize` 1.4 seconds after fonts were ready. The phone requested the sea and procurement images. Desktop also requested the air, road, warehouse and port images. These figures measure initial WebP transfer only. The 65.6% reduction against the earlier 1,343,056-byte mobile baseline remains intact. NEON-003B matched NEON-003.

## Limits and remaining handoff

- Chromium viewport emulation leaves physical phones, Safari, Firefox and screen-reader behaviour unverified. Before submission, check touch input, browser zoom, sticky navigation, focus restoration, error announcements and downloads on those platforms.
- This frontend demonstration has no live pricing, tracking, registration or enquiry delivery. Entries remain unencrypted in local browser storage. Downloaded JSON must be deleted separately. File storage policies can vary by browser.
- Review the [acceptance checklist](../REQUIREMENTS_CHECKLIST.md) and [local run instructions](../README.md) before the separately authorised repository handoff. No public repository, deployment, submission or new ZIP was created.
