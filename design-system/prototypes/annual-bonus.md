# 14 · Annual bonus credits

[← Design system index](../README.md) · [Foundations](../01-foundations.md) · Canvas page: [14 · Annual bonus credits](https://claude.ai/artifact/62ESFez9wPT6KSf9QTKxyB#page-annual-bonus)

CWR-4846, which follows CWR-4775. It covers Chris's Dec 1 proposal in "2026 New Pricing Changes": annual plans cost 12 × the monthly price and come with 20% more credits, in place of 10 × monthly − $1 ("Get Two Months Free!").

- **Upcoming change (applies either way).** The Upgrade plan's Annually tab moves to the bonus model: a "+20% credits" chip instead of "Get Two Months Free!", cards that say just "billed annually", credits that show the bonus (500: 7,200 a year = 6,000 + 1,200), and the bonus listed in the payment Details.
- **Option A: customers can still keep their current price.** Today's "Keep your current pricing" flow stays; only its new-price card's Annually tab shows the bonus plan.
- **Option B: the bonus offer replaces keeping the current price.** Today's price ends on Dec 31. The modal shows the current price (until Dec 31, then the new price) next to annual at the new price with 20% bonus credits, highlighting the free credits and what they're worth. The switch to annual starts right after payment. Existing annual customers can switch to the bonus annual plan now (it starts right after payment and their billing year restarts) or move to it at renewal.

Like 09 · New pricing, it's built on the Broadcast Design System (Inter, `main` #2B5CFF) and mirrors the modal layout shipped in CL2-front-end `src/features/lockInPrice` and `src/Modals/UpgradePlanModal`. The canvas artboards are the clickable prototype, published at https://callloop.github.io/design-prototypes/annual-bonus/ (exported with `tools/canvas/export_canvas_page.py`; one link per flow, `#<artboard>`).

## Screens and states

| Artboard | Link | Notes |
|---|---|---|
| Price list, upcoming change, options | [#BonusOptions](https://callloop.github.io/design-prototypes/annual-bonus/#BonusOptions) | Monthly, annual now, annual bonus (12×), credits per year, ¢ per credit; upcoming change; Option A vs Option B; open questions |
| Upcoming change · Upgrade plan | [#Bonus1Upgrade](https://callloop.github.io/design-prototypes/annual-bonus/#Bonus1Upgrade) | Chip "+20% credits"; annual card "billed annually", "for 7,200 credits / year", "6,000 + 1,200 bonus credits" and the gift-box highlight "1,200 credits free, worth $69.60 at the monthly price"; monthly card hints at the bonus. Payment: monthly/annual radios, bonus row in Details, success modal. The old-price alert links to Keep my pricing (Option A) |
| Option A · Keep your current pricing | [#Bonus1Keep](https://callloop.github.io/design-prototypes/annual-bonus/#Bonus1Keep) | Shipped layout: alert, countdown card, "Keep today's price · Best value", compare, payment, success. Only the new-price card changes (tagged "Changed in Option A"): its Annually tab shows the bonus plan and the gift-box highlight "1,200 credits free, worth $69.60 at the monthly price". "Preview as customer on" switches between monthly 250/500/2,500/10K and annual 500/2,500 |
| Option B · Upgrade plan | [#Bonus2Upgrade](https://callloop.github.io/design-prototypes/annual-bonus/#Bonus2Upgrade) | Same as the upcoming change; the alert says "Annual plans come with 20% bonus credits" and links to the bonus offer |
| Option B · Price-change offer | [#Bonus2Offer](https://callloop.github.io/design-prototypes/annual-bonus/#Bonus2Offer) | Monthly customers: "Switch to annual, get 20% more credits", countdown, left card "Your current price" (today's price until Dec 31, then the new price, "Stay on monthly"), right card the annual +20% offer with a "1,200 credits free, worth $69.60 at the monthly price" highlight; compare bonus annual plans, payment ("Bonus worth" in Details), success, banner "See offer". Annual customers: "Switch to the new annual plan, get 20% more credits", same offer and payment, "Starts right after payment" |

## Design-system components used

Broadcast DS: Modal (`l`, `s` success), Alert (info, warning), Banner (warning), Slider, Select, Tag (green, blue), Button, Radio, Toggle, Modal.Group, SidebarItem, Icon.

## Deviations from the design system

| Value | Where | Why / proposed action |
|---|---|---|
| "+20% credits" chip in the period toggle (`success-1` on `success-3`) | Upgrade plan, offer cards | Replaces the "Get Two Months Free!" discount chip in `ToggleBtn`; same style, new copy |
| Countdown tiles and calendar tile | Option A, Option B | Same as the shipped `TimerCard`; local, as on 09 |

## Open questions

- Bonus delivery: the doc says 20% more credits every month; the Dec 2 meeting said all credits upfront. The artboards show the yearly total.
- Annual plans sold since Dec 1 at 10× − $1: keep that price at renewal, or move to 12× with the bonus?
- The Dec 1 notice promised "keep today's price for 12 months", and some customers already locked in: what happens to them?

Plans run from 500 to 50K credits a month. 75K and 100K (and their annual plans) were refused and aren't in these designs, so the Custom card reads "More than 50,000 credits / mo".
