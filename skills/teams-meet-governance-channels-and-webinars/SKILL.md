---
name: teams-meet-governance-channels-and-webinars
description: Teams Standard/Private/Shared channels, SharePoint mapping, Town Halls, Webinars, Breakout Rooms, and external guest governance.
---

# teams-meet-governance-channels-and-webinars *(v2.0.0 — Production)*

Govern **Microsoft Teams** channel topology (**Standard / Private / Shared** + SharePoint mapping), **Town Halls & Webinars**, **Breakout Rooms**, **external/guest federation**, and **Google Meet / Chat Spaces** host controls.

## When to Use
- Designing org-wide Teams/Space taxonomies, auditing guest access, configuring Town Halls/Webinars/Breakout Rooms, or standardizing screen-share & presenter hygiene.
- For daily Planner/Loop/v1.4 cards -> `teams-channels-adaptive-cards-and-planner`; for Copilot/Facilitator -> `teams-meet-ai-copilot-recaps-and-facilitator`.

## Hard Governance & Security Guards
- **ALWAYS** map **Standard** channels to the Team's parent SharePoint library, **Private/Shared** channels to dedicated isolated SharePoint sites, and audit external/guest membership **quarterly**.
- **ALWAYS** share **`A window`** (`Window Share`), NOT *Entire Screen* (avoids leaking private notifications), enable **`Include computer sound`** for videos, and test audio/mic in `Settings > Devices` beforehand.
- **ALWAYS** enable **Lobby + Presenter/Host Management** for external Webinars, Town Halls, and Google Meet public events; segregate org-only Spaces from guest Spaces.
- **NEVER** grant `Owner` rights to external guests, paste confidential ops alerts into externally shared Channels/Spaces, or allow attendees to bypass the lobby on unmoderated events.
- **Verify:** Run a presenter dry run (`Window Share`, captions, sound, Breakout Room assignment, Q&A moderation, recording ACL check).

## Reference
- [channels-webinars-and-federation-governance.md](./references/channels-webinars-and-federation-governance.md) — Channel/SharePoint matrix, Town Halls, Breakouts, guest policies & QA checklist.
