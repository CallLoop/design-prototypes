# 07 · Broadcast MCP

[← Design system index](../README.md) · [Foundations](../01-foundations.md) · Canvas page: "07 · Broadcast MCP" in the CL2 Design System canvas · Local build: `broadcast-mcp/` (`pages.py`)

The customer side of Broadcast MCP (epic CWR-4668, phase 1 CWR-4703, connect flow and permissions CWR-4701): the settings page, the two-step connect screen an AI app opens in the browser, and the in-chat preview that every send, delete and bulk change waits on. Screens mirror the local preview at `http://localhost:8765`.

## Screens and states

| Screen / state | How to reach it | Notes |
|---|---|---|
| Settings › Broadcast MCP | Artboard `BmcpSettings` (local: `/`) | Server URL + Copy, Connect tabs (Claude Code, Cursor, VS Code, MCP Inspector), Connected apps table with Disconnect. `connected` tweak off = empty state |
| Connect · step 1 Sign in | Artboard `BmcpSignIn` (local: `/connect`) | Preview signs in with an API key; release uses the Broadcast login + org picker (CWR-4669/4670). Developer test-key button is local only |
| Connect · step 2 Permissions | Artboard `BmcpPermissions` | Contacts, Lists, Messages, Media: Off / Read / edit (send, upload) / delete. Default Read; destructive levels never default. `keyCannotReadLists` tweak shows a disabled area. Inbox, Broadcasts, Import/export: Coming soon. Default from number; "Always on" confirmation note |
| In the AI app · send preview | Artboard `BmcpChatConfirm` | Illustrative chat: preview card (To, From, Text, Length), Yes / No; sent and not-sent states |

## Design-system components used

| Component | Variant(s) | Where |
|---|---|---|
| Button | Primary, Secondary, Danger (small) | Continue / Connect, Cancel / Copy, Disconnect |
| Input / Select | Default, Disabled | API key, from number, permission levels |
| Alert | Info, Warning, Success, Error (compact) | Sign-in note, confirmation note, sent state, key without read access |
| Tag / pill | Blue | "MCP · local preview", tabs |
| Card | Default (8px radius, 1px border) | Every section |
| Table | Default | Connected apps |

## Tokens used

Text #14161A / #2C2D2E / #757D8A · surfaces #FFFFFF, #F3F5F8 · borders #E0E6EE, #B7BFC8 · accent #1364F9 / #1854EA, #E7EFFE / #D0E0FE · success #05944F / #E7F6ED · warning #855A04 / #FFF8E9 · error #E11900 / #FFF1F0 · shadow-1 · radii 4 / 8 · Inter.

## Deviations from the design system

| Value | Where | Why / proposed action |
|---|---|---|
| Logo tile 28px, radius 7, "B" placeholder | Header, app icons | Placeholder until Broadcast brand assets exist; replace with the real logo |
| Pill tabs (radius 16) | Connect an app | No tab component that fits a small code switcher; keep local or add a "segmented pill" variant |
| Compact alerts (10px 12px, 13px text) | Notes on both connect steps | Same need as Mandatory 2FA; covered by a proposed Alert "compact" size |

## Open questions

- Release sign-in: Broadcast login + organization picker (CWR-4669, blocked by CWR-4625) — screen not designed yet.
- Changing permissions today means disconnect and reconnect; is an "Edit permissions" action on the settings page wanted for v1?
- The chat artboard is illustrative: the real look depends on each AI app; only the preview content is ours.
