# NEON-004 · Microscopic homepage audit

**Scope** · Local baseline `6aba6e4`. Chromium visual review, computed layout, keyboard, emulated touch and targeted failure checks. Measurements are in CSS pixels, rounded where appropriate. The [baseline report](NEON-004-BASELINE-REPORT.md) covers the test matrix. Issue IDs refer to the [backlog](NEON-004-IMPROVEMENT-BACKLOG.md).

## Corporate assessment

Neon's strongest feature is the connection between a visible service and the next business decision. The freight selector changes location hints, product details specify what to request, and each logistics stage identifies a record. These details give the page more credibility than the broad opening slogan alone. The main risks are inconsistent keyboard behaviour, low-contrast controls and the expectation that a deleted local entry is gone from every open tab.

**Preserve** the white editorial layout, charcoal type, angled orange N and image edge, local photography, manual freight controls, distinct logistics and customer journeys, native dialogs, explicit local-only disclosure and the illustrative network caption. Keep the 17 sections on one page. No evidence supports a redesign or framework change.

## Section observations

Component names below resolve under `src/components/`. Styles are in `src/styles/`, shared typography in `src/index.css` and business copy in `src/data/`.

| # | Section and source | Browser observations and assignment coverage |
| --- | --- | --- |
| 01 | Header · `Layout.tsx`, `header.css` | The angled mark, six sticky links and dark enquiry action align with the content below. The mobile menu dismisses with Escape. Its open state persists across a desktop resize and return. The phone logo has a shallow hit area. N4-10, N4-11. |
| 02 | [Trade hero](laptop.webp) · `Hero.tsx`, `hero.css` | A two-line headline and import, export and logistics label sit clear of the ship. The diagonal crop works at laptop width. The plane and truck match their modes under normal loading. Persistent route labels, cargo choice and swap are clear. Empty Enter, field contrast and a failed slide request need attention. N4-02, N4-03, N4-09. |
| 03 | [Freight and logistics](services.webp) · `Catalogue.tsx`, `catalogue.css` | Five rows pair sea, air, land, warehouse and customs services with a shared preview. Phones place a thumbnail beside each row. The default warehouse scene avoids repeating the ship immediately. Mixed pointer and keyboard input can disagree. N4-08. |
| 04 | [What we source](portfolio.webp) · `Catalogue.tsx`, `trade.ts` | Eight categories include the six specified plus packaging and automotive parts. Four columns become two on phones. Two-line titles remain legible. The 2/3/3 filter split and modal return preserve context. The close control can scroll away. N4-03, N4-04. |
| 05 | From brief to bulk order · `Operations.tsx` | The sample photograph gives the buyer and supplier a concrete task. Three numbered rows cover supplier identification, itemised offers, negotiation and bulk purchase coordination. The photograph leads on mobile. |
| 06 | Why source with Neon? · `operations.ts`, `operations.css` | The thin divider keeps supplier checks, comparisons across categories and shared decisions attached to procurement. Copy distinguishes verifiable details from gaps. The compact icon strip is more generic than the sample review above. |
| 07 | Shipping documents · `Operations.tsx` | Five native disclosures separate invoice, packing list, origin, transport and import/export checks. Orange plus signs rotate when expanded. Guidance directs route-specific questions to a broker. |
| 08 | Customs clearance · `Operations.tsx`, `operations.ts` | The adjacent list covers rules, HS classification, duties and paperwork without guaranteeing approval. At 1440 the two columns are each 577 px wide. On mobile documents precede customs in reading order. |
| 09 | Checks before dispatch · `Operations.tsx` | The calliper photo supports measurable acceptance criteria. Supplier capability, product checks, packing, labelling and inspection records lead to one inspection action. The switch from a neutral band to white gives the image room. |
| 10 | [End-to-end logistics](supply-chain.webp) · `Operations.tsx`, `operations.css` | Eight numbered nodes connect sourcing through delivery. The dark band and selected orange node distinguish this diagram. The four-by-two tablet grid becomes a vertical phone list. The shared record can fall below short viewports. N4-05. |
| 11 | [Your order in six steps](timeline.webp) · `Operations.tsx` | An open vertical timeline uses a fine rule and numbered stops for enquiry, specifications, matching, quote, shipping and follow-up. It clearly separates the customer's decisions from the operational records above. |
| 12 | Warehousing and distribution · `Operations.tsx` | The aisle crop centres the forklift. The photo repeats the service preview at a substantial distance. The copy covers receiving, inventory, storage, dispatch and carrier tracking updates. There is no suggestion of live tracking here. |
| 13 | [Global buyers and suppliers](network.webp) · `Network.tsx`, `network.css` | Three actions map to buyer, supplier and partnership enquiries. Orange traces stand out against the subdued globe. The caption identifies conceptual coverage. Simultaneous focus and hover can light two nodes. N4-08. |
| 14 | Why businesses choose Neon · `Network.tsx`, `operations.ts` | Six principles cover planning, connections, quality, communication, order fit and coordination. The icon rows repeat the pattern in section 06. Sample approval, changed sailing dates and carton handover are the most persuasive examples. |
| 15 | Customer and partner feedback · `Network.tsx` | A compact ruled invitation explains review permission and the absence of verified reviews. Its orange action opens Feedback. No invented client identity, endorsement or performance figure was observed. |
| 16 | [Global business enquiry](enquiry.webp) · `Contact.tsx`, `enquiry.ts`, `contact.css` | Five paths feed a seven-field form. The sample-data notice is visible before entry. Load, save, download and deletion work in the ordinary single-tab flow. See N4-01, N4-03, N4-06 and N4-07 for exceptions. |
| 17 | Footer · `Layout.tsx`, `contact.css` | The repeated wordmark, description, quick links and contextual service and category actions make a useful final directory. At 390 the footer spans 934 px. Two-column product links keep it navigable, with Back to top at the end. N4-11. |

## Responsive and visual evidence

All nine representative views showed **0 px horizontal overflow**. Full-page inspection included desktop, tablet and phone. The following measurements supplement the regression suite's standard heights.

| Viewport | Observed layout |
| --- | --- |
| 320 × 568 | The two headline lines and quote action fit. The route form begins below the initial view. Short dialogs and stage details require scrolling. |
| 360 × 740 | The sticky header is 64 px. The first field on a direct contact visit starts near y=551. |
| 390 × 844 | 20 px side gutters, a full-width 390 × 230 photograph, and a 350 px route form. The route submit button starts at y=937. |
| 430 × 932 | Both location fields are visible initially. The route submit button starts at y=972. The general quote remains available above the photo. |
| 768 × 1024 | The split hero keeps the bow in view. The form uses two rows. The contact shortcuts stack above the form and the first field starts near y=706 on direct entry. |
| 1024 × 768 | The 942 px inner width accommodates desktop navigation and a single row of route inputs. The photo fills 584 × 403 px. |
| 1280 × 720 | The 66 px route submit button ends at y=683. The complete route band fits. |
| 1440 × 900 | Header, form and section content share an 86 px left edge. The enquiry panel ends at y=762. The next section's label appears near the fold. |
| 1920 × 1080 | Content stops widening at 1320 px with 300 px gutters. The right photo reaches the viewport edge and the title caps at 91 px. |

A 2× Chromium pinch simulation on a 1280 px layout produced a 640 px visual viewport. Separate 640 × 360 and 320 px reflow checks had no horizontal overflow. These checks do not establish native browser zoom, physical device or software keyboard behaviour.

**Typography and contrast.** Manrope H1 weight 770 measured 85.7/89.5 px on desktop and 52.8/55.2 px at 390, with tracking of −4.46 and −2.75 px respectively. Section headings drop from 48.2 to 31 px. The main introduction uses Inter at 18.1/28.1 and 15/23.25 px. Thin rules, consistent line icons and 3–5 px corners unify the light layouts. Calculated palette contrasts were 17.94:1 for ink on white, 7.47:1 for secondary grey on white, 6.29:1 for ink on orange and 3.70:1 for the large orange headline on white. Thin boundary colours deserve separate attention in N4-03.

**Interaction.** Computed normal timings were 180 ms for the nav indicator, 200 ms for button colours, 350 ms for service previews, 480 ms for the hero image and 900 ms for one network trace. Each sampled effect resolved to 0 ms with reduced motion. Prioritise consistent feedback over adding effects. Touch emulation exposed the short-screen findings. Keyboard checks covered focus movement, Enter, Space, Escape, form validation and dismissal. No screen reader was used.

## Engineering assessment

- `App.tsx` composes the page. Typed request data flows from the hero and catalogue through one callback into `Contact.tsx`. The explicit distinction between an absent route and a cleared route protects draft edits. Keep regression coverage around that distinction.
- The main concentration of responsibility is in `Contact.tsx`, which coordinates validation, draft fields, persistence and confirmation. Storage reads and writes have different error paths. Isolate that boundary when addressing N4-01 and N4-07. A global state library would add little here.
- `Heading` and `Photo` centralise recurring markup. Feature CSS files are easy to locate. N4-03 can consolidate repeated field strokes while keeping the current palette. `Hero.tsx` and `Shared.tsx` need a clear handoff on image failure.
- The document has one H1, ordered section headings, header, navigation, main and footer landmarks, a skip link, labelled native form controls, disclosures and a native dialog. The title, description, language, viewport, favicon and Open Graph fields are present. The social image uses a relative URL. External preview rendering was outside this local review.
- `tests/homepage.mjs` covers the main journeys. Its normal single-page and explicit-button paths explain why cross-tab deletion and implicit submission escaped detection. Each future fix should add its reproduction before changing behaviour. No numerical score is assigned.
