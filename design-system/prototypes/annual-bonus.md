# 14 · Annual bonus credits

[← Design system index](../README.md) · [Foundations](../01-foundations.md) · Canvas page: [14 · Annual bonus credits](https://claude.ai/artifact/62ESFez9wPT6KSf9QTKxyB#page-annual-bonus)

CWR-4846, which follows CWR-4775. It covers Chris's Dec 1 proposal in "2026 New Pricing Changes": annual plans cost 12 × the monthly price and come with 20% more credits, in place of 10 × monthly − $1 ("Get Two Months Free!").

- **Upcoming change.** The Upgrade plan's Annually tab moves to the bonus model: a "Get 20% More Credits!" chip instead of "Get Two Months Free!", and the bonus listed in the payment Details.
- **Plan cards, after the Dec 9 product review (Chris).** Every plan card leads with credits in large type: credits a year with the bonus on annual (500 plan: 7.2K credits / yr), credits a month on monthly (500 credits / mo), then the price for the period ($348 / year on annual, $29 / month on monthly, so the two don't read as the same "$29 / mo"), then the price per credit, written exactly as in the "NEW Per plan credit" and "Annual per credit" columns of the 2026 pricing table (decimals as written there, e.g. 3.45¢, 4.0¢); under it "Additional credits X¢ each" from the "NEW Extra credit" column (500: 6.7¢), Upgrade plan cards only rather than calculated (monthly 5.8¢; annual 5.8¢ struck through and 4.8¢ effective, which drops as the slider moves up), then the bonus as a count, "1,200 bonus credits" (no "+": already in the total) (a year). From 1,000 up the headline is shortened (1K, 2.5K, 12K); details keep full numbers. Bonus credits land every month. The gift-box "worth $X" highlight is gone from the cards; "Bonus worth / year" stays in the payment Details.
- **Decision (Dec 10): Option A, customers can still keep their current price.** Today's "Keep your current pricing" flow stays; both its cards use the credits-first layout and the new-price card's Annually tab shows the bonus plan. Option B (a bonus offer replacing the keep option) was dropped and its artboards removed.

Like 09 · New pricing, it's built on the Broadcast Design System (Inter, `main` #2B5CFF) and mirrors the modal layout shipped in CL2-front-end `src/features/lockInPrice` and `src/Modals/UpgradePlanModal`. The canvas artboards are the clickable prototype, published at https://callloop.github.io/design-prototypes/annual-bonus/ (exported with `tools/canvas/export_canvas_page.py`; one link per flow, `#<artboard>`).

## Screens and states

| Artboard | Link | Notes |
|---|---|---|
| Price list, upcoming change, options | [#BonusOptions](https://callloop.github.io/design-prototypes/annual-bonus/#BonusOptions) | Monthly, annual now, annual bonus (12×), credits per year, ¢ per credit; monthly ¢ per credit, annual effective ¢ per credit; upcoming change; the Option A decision; open questions |
| Upcoming change · Upgrade plan | [#Bonus1Upgrade](https://callloop.github.io/design-prototypes/annual-bonus/#Bonus1Upgrade) | Chip "Get 20% More Credits!"; annual card (blue border) 7.2K credits / yr, $348 / year, ~~5.8¢~~ 4.8¢ effective per plan credit, "1,200 bonus credits" (no "+": already in the total); monthly card 500 credits / mo, $29 / month, 5.8¢ per credit, and an outlined green callout (dashed border, gift icon) "Get 1.2K bonus credits / yr with annual" that switches to the Annually tab. The slider shows monthly credits on Monthly and yearly credits (×12: 6K … 600K) on Annually, as in the live UI. Payment: radios with credits (monthly / mo, annual / yr) and the period price, Details with bonus / mo, credits / year, per credit; success modal. The old-price alert links to Keep my pricing |
| Keep your current pricing | [#Bonus1Keep](https://callloop.github.io/design-prototypes/annual-bonus/#Bonus1Keep) | Shipped layout: alert, countdown card, "Keep today's price" (no "Best value" tag since Dec 10), compare, payment, success. Both cards use the credits-first layout: keep card 6K credits / yr, $252 / year, 4.2¢ per credit; new-price card (tagged "Changed") with Monthly / Annually, the Annually tab showing the bonus plan as on Upgrade plan. "Preview as customer on" switches between monthly 250/500/2,500/10K and annual 500/2,500 |

## Design-system components used

Broadcast DS: Modal (`l`, `s` success), Alert (info, warning), Banner (warning), Slider, Select, Tag (green, blue), Button, Radio, Toggle, Modal.Group, SidebarItem, Icon.

## Deviations from the design system

| Value | Where | Why / proposed action |
|---|---|---|
| "Get 20% More Credits!" chip in the period toggle (`success-1` on `success-3`) | Upgrade plan, offer cards | Replaces the "Get Two Months Free!" discount chip in `ToggleBtn`; same style, new copy |
| Countdown tiles and calendar tile | Keep your current pricing | Same as the shipped `TimerCard`; local, as on 09 |

## Open questions

- Annual plans sold since Dec 1 at 10× − $1: keep that price at renewal, or move to 12× with the bonus?
- The Dec 1 notice promised "keep today's price for 12 months", and some customers already locked in: what happens to them?

Plans run from 500 to 50K credits a month. 75K and 100K (and their annual plans) were refused and aren't in these designs, so the Custom card reads "More than 50,000 credits / mo".
