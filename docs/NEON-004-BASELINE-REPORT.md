# NEON-004 · Engineering baseline

**Verified locally on 19 December 2026** · Prashant Singh · Klanvision IT Solution Private Limited

**Baseline** `6aba6e4ff938486c3f86b6c0b7ae8869cca2c3d8` on `main` in `neon-global-trade 2`. The working tree was clean at this commit. It captures the completed NEON-003B homepage. The NEON-004 reports follow in a documentation-only commit. This is an interim baseline ahead of the candidate's 25 December deadline.

**Decision** · Retain the implementation. All 17 sections are present. No P0 blocker was found and no application fix was made. Three P1, six P2 and two P3 findings remain open. See the [section audit](NEON-004-MICROSCOPIC-AUDIT.md) and [prioritised backlog](NEON-004-IMPROVEMENT-BACKLOG.md).

## Git record

The original commits `a8037e1` and `7005f1d` remain ancestors. The three commits below group the 37 outstanding NEON-003B files by purpose. Their timestamps record when this work was committed.

| Commit | Content |
| --- | --- |
| `5053abc` | Corporate identity, homepage components, content and CSS |
| `219b9e5` | Existing browser test additions for discovery, filters, network and logistics |
| `6aba6e4` | Design report, checklist, project status, README and 15 linked visual references |

Git integrity and whitespace checks passed. The package manifest, lockfile and 16 original WebP images are unchanged from `7005f1d`. Dependencies, caches, environment files, build output and the offline preview stay outside Git. The original ZIP and backups were left alone. No remote, push, deployment, submission or new archive was created.

## Assignment coverage

I checked all five pages of the supplied Klanvision PDF, including the 17 requirements on printed pages 3–6, against the rendered page and source. There is one homepage. Sections 01–04 cover identity, freight and discovery, 05–09 cover procurement and compliance, 10–12 cover logistics and delivery, and 13–17 cover trade relationships, feedback, contact and the footer. The [audit](NEON-004-MICROSCOPIC-AUDIT.md) records each match.

- The project title names Neon. Sections 11 and 16 in the PDF also mention RELANCE. The site consistently uses Neon and retains both requested functions.
- Section 13 uses the partnership enquiry option. The network caption identifies the routes as illustrative. No offices, certifications, named partners, shipment statistics or endorsements were invented.
- Section 15 offers a feedback process and discloses that verified reviews are unavailable. Actual testimonials and customer stories require approved source material.
- Section 16 is a working **local demonstration**. It validates, stores, exports and deletes sample entries. It cannot send an enquiry, return a live quote or track a shipment. Browser storage is unencrypted. Deletion cannot recall a downloaded file. A second open tab may also retain a stale export until refreshed, tracked as N4-01.
- The white and orange direction comes from the subsequent company feedback. The page preserves the original mark, black-first typography, angled freight composition, local photographs and the distinct operational diagram and customer timeline.

## Verification at the baseline

Node 24.11.1, Vite 7.3.8 and Playwright Chromium 151.0.7922.34 were used. No dependencies were installed.

| Check | Observed result |
| --- | --- |
| TypeScript, ESLint and production build | `npm run typecheck`, `npm run lint` and `npm run build` passed. Vite reported 76.85 kB JavaScript and 10.04 kB CSS after gzip. |
| Browser regression | `npm test` passed on production preview, a fresh development server and the offline file. All runs covered 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. No suite console errors, missing anchor targets, broken images or horizontal overflow. All 16 distinct WebPs decoded. |
| Navigation and discovery | Initial fragments, reloads, sticky offsets, section ownership, Back/Forward, menu dismissal, slide and mode synchronisation, route reversal, five service and eight product dialogs, filters, disclosure controls, eight stages and three network actions passed their scripted checks. |
| Enquiry journeys | Edited routes, independent cargo and product fields, type changes, retained notes, native and custom email rejection, unchanged storage on invalid input, blocked-write retry, JSON equality and single-tab deletion passed. Extra probes found exceptions to the usual paths in N4-01, N4-02 and N4-07. |
| Offline integrity | Running `scripts/offline.mjs` against the fresh build reproduced the existing 381,649-byte `Open-Neon.html` exactly. It uses the adjacent `public/` assets. |
| Accessibility | Axe returned zero violations in the tested initial HTTP views at 390 and 1440 px. Further production scans passed for the 390 px open menu and, at both widths, a product dialog, a service dialog and both forms showing validation errors. Manual findings remain in N4-03 through N4-06. |

Two fresh cache-disabled production runs at each size matched the [NEON-003B measurements](NEON-003B-INTERNATIONAL-DESIGN-REPORT.md#initial-image-transfer). At 360 × 740 the two initial WebPs transferred **462,174 bytes**. At 1440 × 900 six transferred **1,060,904 bytes**. These are resource timing totals 1.4 seconds after fonts were ready, before scrolling. They exclude other resources and later interactions.

## Verification limits

All successful browser checks used Chromium. Phone sizes and touch were emulated. A macOS WebKit harness returned no usable DOM result on file or loopback HTTP. Safari compatibility remains unverified. Firefox, Playwright WebKit and Lighthouse were unavailable locally. Physical devices, screen readers and native desktop zoom still need manual checks. Automated results establish coverage for the exercised states only.
