---
name: teams-channels-adaptive-cards-and-planner
description: Microsoft Teams channels, Adaptive Cards v1.4, Loop meeting notes, channel email, and New Planner task boards.
---

# teams-channels-adaptive-cards-and-planner *(v2.0.0 — Production)*

Build clean **Microsoft Teams** project channels, **Adaptive Cards v1.4** alerts, **Loop** collaborative notes, and **New Planner** task boards backed by SharePoint.

## When to Use
- Organizing project channels, pinning high-signal hubs, configuring channel email intake, or pairing Loop + New Planner.
- For complex **Workflows/v1.5 approvals/bots**, route to `teams-chat-workflows-webhooks-and-bots`; for **Private/Shared governance & webinars**, route to `teams-meet-governance-channels-and-webinars`.

## Hard Engineering & Security Guards
- **ALWAYS** target **Power Automate Workflows** (never retired O365 Incoming Webhooks/Connectors).
- **ALWAYS** keep Adaptive Card JSON **`<= 28 KB`**, pin **`"version": "1.4"`** for broad Desktop/Mobile/Web compatibility, set **`"wrap": true`** on every `TextBlock`, and enforce `https://` on `Action.OpenUrl`.
- **ALWAYS** prefer `FactSet` over wide `ColumnSet` grids (`>3` columns crush on mobile), audit SharePoint Files tab ACLs before linking, and use `2s -> 8s -> 30s` backoff on `429`/`5xx`.
- **NEVER** commit webhook URLs to Git, mix automated alert floods into human chat channels, or leave project channels unnamed/unpinned.
- **Verify:** Validate JSON via `json.load`, preview in **Adaptive Cards Designer**, test Desktop + Mobile Teams rendering (EN + Arabic RTL).

## References & Template
- [playbook-and-videos.md](./references/playbook-and-videos.md) — Card v1.4 patterns, Planner/Loop recipes, email-to-channel & troubleshooting.
- Starter: [`teams_adaptive_card_v14.json`](../../templates/teams_adaptive_card_v14.json)
