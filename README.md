# Neon Global Trade

A responsive homepage for an import, export and logistics business. The internship assignment was to explain an international trade journey on a single page and help a visitor prepare a relevant enquiry.

| Desktop · 1440 × 900 | Mobile · 390 × 844 |
| --- | --- |
| [![Neon desktop homepage with sea freight and a route form](docs/neon-008/desktop.webp)](docs/neon-008/desktop.webp) | [![Mobile layout with menu, freight controls and stacked route fields](docs/neon-008/mobile.webp)](docs/neon-008/mobile.webp) |

[Full desktop page](docs/neon-008b/desktop-full.webp) · [Full mobile page](docs/neon-008b/mobile-full.webp)

**Try a journey.** Select Air, enter two different cities and start an enquiry. Return to Products, filter the catalogue and choose a category. The form keeps the shipment details alongside the new product. Save a sample, download its JSON and delete the entry.

**Use sample data only.** Enquiries stay in unencrypted browser storage. Nothing is sent to Neon. Deleting a record leaves any downloaded copies on the device.

## Run locally

**From the local release ZIP**, extract the whole folder and open `Open-Neon.html`. Keep `public/` beside it. The offline preview needs no server or package installation.

**From source**, use **Node.js 24** and npm from the project root. No account, API key or environment file is required.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. Stop the server with Ctrl+C when finished.

## Build and verify

```sh
npx playwright install chromium --only-shell
npm run lint
npm run build
npm test
```

The build runs `npm run typecheck` before Vite. The test starts its own production preview. Use `npm run preview` to explore the built site manually. For Linux browser dependencies and optional settings, see [Testing](docs/TESTING.md).

```sh
npm run offline
npm run test:offline
```

Open `Open-Neon.html` directly after generation. Keep the adjacent `public/` directory for the photos and mark. Storage sharing between local files varies by browser.

## Homepage scope

| Sections | What visitors can do |
| --- | --- |
| 01–04 | Navigate the sticky header, switch freight modes, explore five services and filter eight product categories. |
| 05–09 | Review procurement, supplier comparisons, shipping documents, customs and quality checks. |
| 10–12 | Select eight supply-chain stages, follow a six-step timeline and review warehousing and distribution. |
| 13–17 | Explore buyer and supplier roles, read about Neon, leave feedback, prepare an enquiry and return home from the footer. |

The [17-section checklist](REQUIREMENTS_CHECKLIST.md) explains coverage. Routes are illustrative. The feedback section invites reviews and discloses that none have been verified.

## Engineering

React 19, strict TypeScript, Vite 7, Tailwind CSS 4, component styles and Lucide icons. A shared enquiry callback connects local component state to one form. Native links, disclosures and dialogs support keyboard navigation. The hero loads freight photos on demand and offers a retry if one fails.

```text
src/
  App.tsx       Page composition and enquiry handoff
  components/   Sections and shared controls
  data/         Trade content, types, validation and storage
  styles/       Section styles alongside shared rules in src/index.css
public/         Local WebPs, vector mark and third-party notices
scripts/        Offline generator
tests/          Playwright and axe checks
docs/           Technical notes, reports and screenshots
```

## Verification

Chromium passed production and offline tests at nine widths from 320 to 1920 px. Axe found zero violations on the initial HTTP page at 390 and 1440 px. Initial WebP transfer at 360 × 740 was 462,174 bytes across two images. Firefox, Safari, physical devices and screen readers still need manual checks.

[Final acceptance](docs/NEON-009A-FINAL-ACCEPTANCE-REPORT.md) · [Visual comparisons](docs/NEON-008B-MICROSCOPIC-POLISH-REPORT.md) · [Architecture](docs/ARCHITECTURE.md) · [Documentation index](docs/README.md)

**Author** · Prashant Singh
