# How the homepage works

[App.tsx](../src/App.tsx) renders one page. Header and Footer surround a main landmark containing Hero, Catalogue, Procurement, Compliance, Logistics, Network and Contact. The three operations components live in [Operations.tsx](../src/components/Operations.tsx). Shared headings, the wordmark and the image helper live in [Shared.tsx](../src/components/Shared.tsx).

## One form for multiple entry points

A visitor can start with a shipment and later add a product. Each section manages its own controls and sends a typed [RequestContext](../src/data/trade.ts) to the same callback. App uses a ref to call `Contact.begin`. Only Contact needs the draft fields, validation errors and saved list.

```mermaid
flowchart LR
  Hero[Hero and RouteForm] -->|mode, route, cargo| App[App.enquire]
  Catalogue[Catalogue dialog] -->|service or product| App
  Links[Header, operations, network and footer] -->|request type or topic| App
  App --> Form[Contact.begin]
  Form -->|validated save| Store[(localStorage)]
  Store -->|refresh| List[Saved enquiries]
  List -->|reread entry| File[JSON download]
```

- **Route.** [Hero](../src/components/Hero.tsx) shares the selected index between the slide and transport controls. Enter and **Start enquiry** submit the same form. Trimmed locations need at least two characters each and must differ ignoring case. The first invalid field receives focus. Only the explicit **Request a quote** action accepts two blank locations.
- **Selection.** [Catalogue](../src/components/Catalogue.tsx) filters products locally and shares a native dialog across services and products. Each opening gets a fresh selection, even for the same card. A layout effect opens the dialog and resets scrolling. A queued close event clears content only while the dialog is closed.
- **Handoff.** [Contact](../src/components/Contact.tsx) merges incoming context, focuses the form panel and prefills the requirement until the visitor edits it. Product category and cargo are separate. A freight service can update an existing route’s mode. A fresh quote can explicitly clear route or cargo. Shortcuts preserve omitted fields.

## Storage and recovery

[enquiry.ts](../src/data/enquiry.ts) validates fields and checks stored records. The draft lives in React state. Saving checks the current collection and writes a timestamped entry under `neon.enquiries`. Failed writes leave the draft intact. There is no server, encryption or transactional protection against simultaneous writes.

Storage events, window focus and tab visibility refresh the list. Deletion and JSON export reread storage to avoid acting on stale rows. A missing key is an empty collection. Malformed JSON, unsupported records and inaccessible storage produce separate warnings. Removing unreadable data requires confirmation and an exact comparison with the original value. A change cancels removal. The operation affects the entire Neon collection and leaves unrelated keys alone.

## Navigation and accessibility

[Header](../src/components/Layout.tsx) aligns direct links after mount and again once fonts settle, unless the visitor has interacted. CSS scroll padding accounts for the sticky header. A hash change realigns the target. Scrolling updates `aria-current`. The menu collapses on entry to the desktop layout at 960 px and transfers focus if a control disappears.

The dialog has a labelled heading, a reachable Close button and native Escape handling. The selected supply-chain stage exposes a Details link to a live region. Form errors use descriptions separate from labels. Visible focus, reduced motion and keyboard precedence over incidental hover support different input methods.

## Design system

[Shared CSS](../src/index.css) defines the shell, fluid spacing, control styles and colour tokens. White and warm surfaces frame charcoal text (`#171716`). Bright orange (`#ff6b15`) carries the brand, darker orange (`#b83d05`) marks focus and links, and `#898680` outlines controls. [Section styles](../src/styles/) handle the responsive layouts.

Headings use Manrope and body text uses Inter. The Latin variable WOFF2 files come from the two `@fontsource-variable` packages, version 5.3.2, under the SIL Open Font License 1.1. Vite bundles the fonts locally. The [offline generator](../scripts/offline.mjs) embeds fonts, CSS and JavaScript and points images at `public/`. See [third-party notices](../public/THIRD_PARTY_NOTICES.txt) and [image provenance](IMAGERY.md).

## Photo loading

The initial hero requests the sea image. Other modes load when selected. Each slide tracks its own result so late responses cannot select another mode. The previous image may remain during loading. Failure shows the selected transport, status and a retry control. The catalogue mounts its image grids near the viewport using `IntersectionObserver` and loads them immediately if the API is absent.
