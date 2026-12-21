# NEON-004 · Prioritised improvement backlog

**After NEON-007** · 0 P0, 0 P1, 0 P2 and 0 P3 open. All 11 findings are closed. The original evidence and acceptance criteria are retained below.

[NEON-005 reliability](NEON-005-FUNCTIONAL-RELIABILITY-REPORT.md) · [NEON-006 interaction](NEON-006-INTERACTION-ACCESSIBILITY-REPORT.md) · [NEON-007 resilience](NEON-007-RESILIENCE-REPORT.md)

**NEON-004 baseline** `6aba6e4` · 0 P0, 3 P1, 6 P2, 2 P3. Estimates cover a focused change and its regression check. Paths use `src/components/`, `src/styles/` and `src/data/` unless otherwise stated.

## P0 · Critical

None confirmed. The single homepage, all 17 sections and the core local journeys are intact. The lack of verified testimonials and the local-only enquiry model are disclosed constraints. No emergency correction was necessary.

## P1 · Closed in NEON-005

N4-01 (`5a6c2be`), N4-02 (`a59d79d`) and N4-03 (`5aa865f`) passed regression checks. The descriptions below preserve the original evidence and acceptance criteria.

### N4-01 · Remove stale downloads across tabs

**16 · Business enquiry** · `Contact.tsx` · 2–4 h · Medium risk to drafts and confirmation state.

Save a sample in tab A, open the saved list in tab B, then delete in A. On returning to B, storage was empty but the displayed JSON link still contained the sample email until reload. This reproduced on local HTTP and in the offline preview.

Refresh saved entries on storage changes and when a tab becomes active. Recheck availability before exporting. Preserve unsaved fields and clear obsolete confirmations. Verify in two tabs that deletion removes the row and export, while an unrelated draft survives. This makes the shared-device deletion guidance reliable.

### N4-02 · Give Enter the same validation as Start enquiry

**02 · Trade enquiry** · `Hero.tsx`, `RouteForm.proceed` · 1–2 h · Medium risk to general quotes and route handoff.

With both locations empty, pressing Enter in Origin opened a general Sea freight quote. Clicking Start enquiry flagged Origin. The earlier external submit button receives the implicit submission and can clear a previous route.

Make Start enquiry the default form action. Reserve the empty-route exception for an explicit Request a quote action. Test Enter from each field with empty, partial, identical and valid locations. Check that invalid input preserves the previous route, and that the explicit general quote still works. This prevents unintended changes to a prepared shipment.

### N4-03 · Increase form and selection visibility

**01, 02, 04, 16 · Navigation, route, filters and contact** · `src/index.css`, `header.css`, `hero.css`, `catalogue.css`, `contact.css` · 1–2 h · Low risk to visual hierarchy.

Calculated contrast is 2.35:1 for the contact input border against white and 1.63:1 for the route border against its warm background. Thin orange indicators reach 2.64:1 on the warm surface and 2.85:1 on white. Axe did not flag these visual risks.

Use a stronger shared stroke for controls and a deeper selection indicator. Preserve bright orange brand fills and dark text. Target at least 3:1 against adjacent surfaces for essential boundaries and indicators. Retain a shape cue, check default, focus, error and selected states at 320 and 1440 px, and confirm no layout shift. This helps visitors locate inputs and read selection at a glance.

## P2 · Closed in NEON-006

N4-04 (`b5ccb84`), N4-05 (`f693d74`), N4-06 (`ec87f57`) and N4-08 (`4013b61`) passed regression checks. The original observations and acceptance criteria follow.

| ID · section and source | Observed problem and evidence | Proposed change, benefit and acceptance check | Effort · regression risk |
| --- | --- | --- | --- |
| **N4-04** · 03–04 · `Catalogue.tsx`, `catalogue.css` | At 320 × 568 the warehouse dialog had 107 px of internal scroll. The CTA began at y=582. After scrolling to it, Close moved to y=−74. | Keep a 44 px dismiss control reachable while scrolling. Check the top and bottom at 320 × 568 and 640 × 360, Escape, backdrop dismissal and focus return. Users can exit without retracing their scroll. | 1–2 h · Medium, image or heading overlap |
| **N4-05** · 10 · `Operations.tsx`, `operations.css` | With the diagram aligned under the header, selecting stage two updated the label but its detail began at y=573 on a 568 px phone and y=582 in 390 px landscape. | Offer a visible, keyboard-operable way to reach the updated detail on short screens. Preserve the stable node positions and live announcement. Verify all eight records without forced scrolling. | 2–3 h · Medium, focus and scroll stability |
| **N4-06** · 16 · `Contact.tsx`, `field` | In Chromium's accessibility tree an empty submission changed the field name from “Full name” to “Full name This field is required.” The description repeated the error. | Put the error outside an explicitly associated label. Retain the description and first-error focus. Assert a stable name and one error description before and after validation to reduce repetition. | 0.5–1 h · Low, label association |
| **N4-08** · 03, 13 · `Catalogue.tsx`, `network.css` | At 1440 × 900, focus Air then hover Land. The preview shows Land while Enter opens Air. Focus Buyer and hover Supplier and two map labels light up. | Give visible keyboard focus precedence for previews until pointer activation. Verify one matching highlight, correct activation and reduced motion with both inputs. | 1–2 h · Low, hover responsiveness |

## P2 · Closed in NEON-007

N4-07 (`348cad8`) and N4-09 (`658368b`) passed the production and offline recovery tests.

| ID · section and source | Observed problem and evidence | Proposed change, benefit and acceptance check | Effort · regression risk |
| --- | --- | --- | --- |
| **N4-07** · 16 · `enquiry.ts`, `Contact.tsx` | With deliberately malformed JSON in `neon.enquiries`, the list appeared empty and repeated valid saves blamed permissions or space. The original bytes and draft survived. | Distinguish unreadable data from blocked storage. Explain recovery and require an explicit choice before clearing anything. Test malformed data, blocked writes and retry without losing valid records or drafts. | 2–4 h · Medium, accidental deletion |
| **N4-09** · 02 · `Hero.tsx`, `Shared.tsx` | In a controlled failed request for `air.webp`, the Air headline appeared above the ship. Returning from Land left the truck visible. All shipped images decoded normally. | Keep the previous image during loading, switch to a mode-specific fallback on failure and allow retry. Simulate failure, recovery and rapid switching. Keep quote mode, visible image and accessible text consistent. | 1–2 h · Medium, loading and transition timing |

## P3 · Closed in NEON-007

N4-10 (`c7cd1e2`) and N4-11 (`831a2d1`) passed the breakpoint and interaction target checks.

| ID · section and source | Evidence and proposed outcome | Effort · regression risk |
| --- | --- | --- |
| **N4-10** · 01 · `Layout.tsx`, `header.css` | Open the phone menu at 390 px, resize to 1280 and return to 390. The menu reappears expanded. Reset the disclosure when entering desktop layout and verify focus and Escape on return. This avoids an unexpected overlay after resizing. | 0.5–1 h · Low, focus on breakpoint changes |
| **N4-11** · 01, 17 · `Shared.tsx`, `header.css` | At 320 px both logo links measure 89 × 24 px. At 390 they measure 98 × 27 px. Enlarge only the vertical hit area toward 44 px for easier tapping. Check header height and separation from neighbouring actions. | 0.5–1 h · Low, header spacing |

## Completion record

1. **NEON-005 · Complete.** N4-01 through N4-03 are closed.
2. **NEON-006 · Complete.** N4-04, N4-05, N4-06 and N4-08 are closed.
3. **NEON-007 · Complete.** N4-07, N4-09, N4-10 and N4-11 are closed.

See the [baseline checks](NEON-004-BASELINE-REPORT.md#verification-at-the-baseline) and original [desktop](desktop.webp) and [mobile](mobile.webp) references. Physical devices, browser zoom, screen readers and other browsers remain outside the completed Chromium verification.
