# 06 · Mandatory 2FA

[← Design system index](../README.md) · [Foundations](../01-foundations.md) · Canvas page: "06 · Mandatory 2FA" in the CL2 Design System canvas

Settings › Two factor authentication while `MFA_ENFORCEMENT_ENABLED` is on (CWR-4691, parent CWR-4687). The on/off toggle is removed and an info line explains that 2FA is required; the method list stays.

## Screens and states

| Screen / state | How to reach it | Notes |
|---|---|---|
| 2FA settings — property off | Canvas artboard `TwoFASettings` (`enforced` tweak off) | Same as live today: toggle shown |
| 2FA settings — enforcement on | Canvas artboard `TwoFAEnforced` | No toggle; info alert "Two-factor authentication is required for all CallLoop accounts." |

## Design-system components used

| Component | Variant(s) | Where |
|---|---|---|
| Tag | New (purple), Default (grey) | Title, method row |
| Toggle | On | Title row, property off only |
| Alert | Info, compact (20px icon, single line) | Above the method table, enforcement on |
| Button | Secondary, Medium, with icon | Add authentication method |

## Tokens used

Text #14161A / #757D8A / #2C2D2E · surfaces #FFFFFF, #F3F5F8 · border #E0E6EE · accent #1364F9 · info #E6F7FF / #1885EA · tag purple #F0E4FF / #7A16F5.

## Deviations from the design system

| Value | Where | Why / proposed action |
|---|---|---|
| Compact info alert (10px 12px padding, 20px icon, radius 8) | Enforcement line | Full Alert is too heavy for one sentence; propose an Alert "compact" size |

## Open questions

- Should the "Default" switch and method removal stay allowed when enforcement is on? Ticket says the list stays as is; server keeps at least one active method.
