# Neon | Global Trade & Logistics

**NEON-003B · Prashant Singh · Klanvision IT Solution Private Limited**

A responsive corporate homepage for an international import and export business. Visitors can compare freight services, prepare a sourcing brief and save a trade enquiry in their browser.

![Desktop homepage with sea freight selected and an interactive route enquiry](docs/desktop.webp)

## Open the offline preview

From the project folder, double-click **Open-Neon.html**. Keep the `public` folder beside it. This preview includes the compiled application and fonts and runs without Node.js or a network connection. If your browser blocks local file storage, use the development server below.

The Git source excludes the generated preview. Run `npm run offline` to recreate it after a code change.

## Develop locally

Use Node.js 24 with npm. Development dependencies and the browser used by the test suite require internet access on first installation. There are no credentials, environment variables or backend services to configure.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Run all commands from the folder containing `package.json`.

## Build and verify

```sh
npm run typecheck
npm run lint
npm run build
npx playwright install chromium --only-shell
npm test
npm run preview
```

The build writes a static site to `dist/`. The Playwright suite starts its own preview server for the built files and stops it after testing. `npm run preview` starts a separate server for manual review.

The tests exercise nine viewport widths from 320 to 1920 px. They check section order, direct links, reloads, browser history, active navigation, image decoding, overflow, keyboard navigation, freight controls, service previews, product filters, detail dialogs, supply chain records, network highlights, enquiry prefilling, validation, storage errors, JSON export and deletion. The suite also runs axe on the initial page at 390 and 1440 px over HTTP. Automated checks cover Chromium and do not replace manual assistive technology testing.

## Explore the homepage

- Use the arrows on the freight photograph or select a transport mode in **Trade enquiry**. Both update the headline, image and location hints.
- Focus or hover over a service to preview its photograph. Phones show each image beside its service. Open a row for the details to include in a quote.
- In **What we source**, choose Materials, Equipment or Finished goods. Select **All products** to restore all eight categories.
- Choose a supply chain stage to see the work and its typical record. The separate timeline explains the six steps of a customer order.
- In **Global Network**, focus a buyer, supplier or partnership action to highlight that role. The map illustrates relationships only. Selecting an action opens the local enquiry form.

## Try the enquiry flow

1. Choose Sea, Air or Land. The selected slide and transport mode stay in sync.
2. Enter different origin and destination locations. Choose a cargo type if needed. Both **Start enquiry** and **Request a quote** use the latest locations. For a general quote, leave both locations blank and use **Request a quote**.
3. Review the route in the contact form. Choose a different enquiry type without losing your entries. Cargo and product category are stored separately as `cargoType` and `productCategory` when selected. A service row or product tile also opens an information dialog with a tailored enquiry shortcut.
4. Fill all required fields and select **Save enquiry locally**. The confirmation appears only after the browser accepts the write.
5. Expand **Saved enquiries on this device** to export one entry as JSON or remove it.

No information is sent to Neon. This frontend demonstration saves entries in unencrypted browser storage under `neon.enquiries` for the current origin. Use sample details when testing. Delete saved entries and downloaded files on shared devices. Data stays in that browser until removed or site storage is cleared. Private browsing and local-file restrictions may affect persistence. A blocked save keeps your input for retry.

## Homepage structure

| # | Section | Purpose |
| --- | --- | --- |
| 01 | Header and navigation | Sticky links, mobile menu and enquiry shortcut |
| 02 | Global trade hero | Manual slides and a multimodal shipment enquiry |
| 03 | Comprehensive services | Five freight and logistics previews and service briefs |
| 04 | Global product portfolio | Eight category guides, filters and sourcing actions |
| 05 | Procurement solutions | Sourcing, negotiation and purchase coordination |
| 06 | Procurement network | Supplier checks, offer comparison and communication |
| 07 | Documentation and compliance | Expandable shipping document guide |
| 08 | Customs and trade compliance | Broker coordination and classification support |
| 09 | Quality assurance | Specifications, inspection and quality records |
| 10 | Supply chain operations | Eight selectable stages with example records |
| 11 | How Neon global trade works | Six steps from enquiry through follow-up |
| 12 | Warehousing and distribution | Storage, inventory, dispatch and tracking coordination |
| 13 | Global buyers and suppliers | Illustrative network with buyer, supplier and partnership actions |
| 14 | Why businesses choose Neon | Business approach and quality practices |
| 15 | Customer and partner feedback | Review verification process and feedback option |
| 16 | Global business enquiry | Validated quote, import, export and contact form |
| 17 | Corporate footer | Direct links, contextual enquiries and back to top |

## Screenshots

[Mobile homepage](docs/mobile.webp) · [Laptop homepage](docs/laptop.webp) · [Logistics services](docs/services.webp) · [Product portfolio](docs/portfolio.webp) · [Global network](docs/network.webp) · [Supply chain](docs/supply-chain.webp)

The [international design report](docs/NEON-003B-INTERNATIONAL-DESIGN-REPORT.md) includes matched before-and-after views, design decisions and verification results.

## Implementation

React 19, TypeScript and Vite power the page. Tailwind CSS and scoped component styles handle layout and reduced motion. The white and orange design uses Lucide React icons, Manrope headings and Inter body text. The fonts, original SVG mark and 16 WebP illustrations load locally. The hero keeps its last photo visible as a new slide loads. Catalogue photos load as their grids approach the viewport.

- `src/App.tsx` assembles the sections and routes enquiries to the shared form.
- `src/components/` contains layout, catalogue, operations, network and contact views.
- `src/data/` holds content, enquiry types, field definitions and validation.
- `src/styles/` and `src/index.css` define responsive styles and theme tokens.
- `public/` contains the brand mark, imagery and third-party notices.
- `tests/homepage.mjs` runs the browser checks.
- `scripts/offline.mjs` converts the production build into the local HTML preview.

## Future deployment and submission

For static hosting, run `npm run build` and upload the **contents of dist/**. The Vite build uses relative asset paths so it can run under a repository subdirectory. The included `netlify.toml` sets Node 24, the build command and the publish directory for a Netlify project. Once a public address exists, use an absolute image URL for the Open Graph preview in `index.html`.

For the internship submission, publish the extracted source to a dedicated GitHub repository such as `neon-global-trade`. Include the lockfile, source, assets, tests and documentation. The supplied `.gitignore` excludes generated files. Submit the repository URL through the designated form.

## Scope and limitations

This is a homepage-only demonstration. There is no server submission, live freight pricing, shipment tracking or account registration. No verified reviews, customer logos or contact coordinates were supplied. The feedback section describes the review process without inventing endorsements. The visual assets illustrate the service categories and do not represent Neon-owned facilities.

See the [refinement report](docs/NEON-003-REFINEMENT-REPORT.md), [checklist](REQUIREMENTS_CHECKLIST.md), [project status](PROJECT_STATUS.md), [image sources and prompts](docs/IMAGERY.md) and [third-party notices](public/THIRD_PARTY_NOTICES.txt).
