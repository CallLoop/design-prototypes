# design-prototypes

Design concepts and clickable prototypes for **Call Loop**, kept in one place so they're easy to share with the team via a link.

Each prototype is a single self-contained HTML file — no build step, no dependencies. Open it in a browser and click around.

## Prototypes

| Prototype | File | Design-system page | What it covers |
|---|---|---|---|
| Analytics | [CallLoop-Analytics-Prototype.html](CallLoop-Analytics-Prototype.html) | [02 · Analytics](design-system/prototypes/analytics.md) | Analytics / reporting screens, plus a Forecast tab (credits, volume and value) |
| Buy number | [CallLoop-BuyNumber-Prototype.html](CallLoop-BuyNumber-Prototype.html) | [03 · Buy number](design-system/prototypes/buy-number.md) | Flow for buying a phone number |
| ClickBank integration | [CallLoop-ClickBank-Prototype.html](CallLoop-ClickBank-Prototype.html) | [04 · ClickBank](design-system/prototypes/clickbank.md) | Connecting and using the ClickBank integration |
| Twilio integration | [CallLoop-Twilio-Prototype.html](CallLoop-Twilio-Prototype.html) | [05 · Twilio](design-system/prototypes/twilio.md) | Connecting Twilio and choosing numbers in one flow, plus buying Call Loop or Twilio numbers from one dialog (CWR-4577) |
| Twilio Messaging Service | [CallLoop-TwilioMessagingService-Prototype.html](CallLoop-TwilioMessagingService-Prototype.html) | [08 · Twilio Messaging Service](design-system/prototypes/twilio-messaging-service.md) | Required Messaging Service selector when buying a number through Twilio (CWR-4778) |
| New pricing | [CallLoop-NewPricing-Prototype.html](CallLoop-NewPricing-Prototype.html) | [09 · New pricing](design-system/prototypes/new-pricing.md) | Keep-your-pricing announcement, Upgrade plan on the new plan lines, Buy credits packs per plan (CWR-4775). Built on the Broadcast Design System; React 18 loads from cdnjs |
| Backup card | [backup-card/](https://callloop.github.io/design-prototypes/backup-card/) | 13 · Backup card (canvas) | Ask for a backup payment card and charge it when the primary card fails (CWR-4837). Exported from the design canvas |
| Annual bonus credits | [annual-bonus/](https://callloop.github.io/design-prototypes/annual-bonus/) | [14 · Annual bonus credits](design-system/prototypes/annual-bonus.md) | Annual = 12× monthly + 20% bonus credits; Upgrade plan and Keep your current pricing, Option A (CWR-4846). Exported from the design canvas |
| 2FA app setup key | [2fa-app-key/](https://callloop.github.io/design-prototypes/2fa-app-key/) | 15 · 2FA app setup key (canvas) | Setup key under the QR code in the authenticator app setup modal, with Copy, so the app can be added by pasting the key (1Password) instead of scanning (CWR-4867). Exported from the design canvas |
| Business name match | [name-match/](https://callloop.github.io/design-prototypes/name-match/) | 16 · Business name match (canvas) | Blue info banners on toll-free Business/Contact info, 10DLC Brand/Brand contact info and business profile Business info: business name, website and email must match, or match the DBA (CWR-4899). Exported from the design canvas |

## Design system

The design system is in [design-system/](design-system/README.md), synced from the Figma **00 Design System** file:

- **[01 · Foundations](design-system/01-foundations.md)** covers the design tokens, component specs and technical setup. [tokens.css](design-system/tokens.css) is the source of truth, and every prototype inlines its `:root` block.
- **One page per prototype** (02, 03, …) lists the screens, the components and tokens it uses, and where it deviates from the system.

## Viewing a prototype

- **Online:** the repo is published with GitHub Pages at **https://callloop.github.io/design-prototypes/**, a hub page with a card for every prototype. Each prototype also has a short link, for example [/analytics](https://callloop.github.io/design-prototypes/analytics), [/buy-number](https://callloop.github.io/design-prototypes/buy-number) and [/clickbank](https://callloop.github.io/design-prototypes/clickbank). Its full file name works too. Every push to `main` redeploys the site in about a minute. The repo and site are public, so anyone with a link can open them.
- **Locally:** clone the repo (or download the file) and open the `.html` file in your browser.

## Publishing a design-canvas page

New prototypes are built on the Claude design canvas (one page per prototype, artboards in `.dc.html`). To share one, export its canvas page here instead of linking the canvas:

1. Download the page's files from the canvas artifact (`canvas.json`, its `*.dc.html` artboards and `ds/broadcast/…`) into one folder.
2. Run `python tools/canvas/export_canvas_page.py --src <that folder> --page <canvas page id> --subtitle "CWR-1234 · …"`. It writes `<page id>/` with the artboards, a snapshot of the Design System and a viewer (`index.html`) that plays them with [tools/canvas/dc-lite.js](tools/canvas/dc-lite.js).
3. Add a row to the table above and a `PROTOTYPES` entry in [index.html](index.html) with `file:'<page id>/'`.
4. Commit and push to `main`. Each screen has its own link: `https://callloop.github.io/design-prototypes/<page id>/#<Artboard>`; tweaks go after `?`, for example `#BackupFlowBilling?cards=two`.

Re-run the export after the canvas page changes; it replaces the folder.

## Adding a new prototype

1. Export or save the prototype as a single `.html` file.
2. Name it `CallLoop-<Feature>-Prototype.html`.
3. Paste the `:root` block from [design-system/tokens.css](design-system/tokens.css) into it, unchanged.
4. Create its design-system page from [design-system/prototypes/_template.md](design-system/prototypes/_template.md), then add it to the [design-system index](design-system/README.md).
5. Add a row to the table above.
6. Add an entry to the `PROTOTYPES` list in [index.html](index.html) so it gets a card on the hub page.
7. Add its short link: copy [analytics/index.html](analytics/index.html) to `<slug>/index.html` and change the file name and title in it. The `slug` must match the one in the `PROTOTYPES` entry.
8. Commit and push to `main`.
