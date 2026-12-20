---
name: teams-channels-adaptive-cards-and-planner
description: Microsoft Teams channels, Workflows webhooks, Adaptive Cards v1.4, and Planner sync.
---

# teams-channels-adaptive-cards-and-planner *(v1.1.0 — Experimental)*

Design **Microsoft Teams** channel architecture, **Power Automate Workflows** webhooks (replacing retired Office 365 Connectors!), **Adaptive Cards v1.4**, and **New Planner** task boards.

## When to Use
- Automated alert cards, approval flows, project channels backed by SharePoint/Planner, or legacy Connector migrations.

## Hard Engineering & Security Guards
- **ALWAYS** target **Power Automate Workflows** (*Post to a channel when a webhook request is received*) — legacy **Office 365 Incoming Webhooks / Connectors** are **deprecated/retiring**!
- **ALWAYS** keep Adaptive Card payloads **`<= 28 KB`**, pin schema **`version: "1.4"`** (widest M365 Desktop + Mobile + Web support), set `wrap: true` on `TextBlock` elements, and validate `Action.OpenUrl` links use `https://`.
- **ALWAYS** audit SharePoint/Files tab permissions before posting sensitive links, and wrap outbound POST calls in `2s -> 8s -> 30s` backoff on `429`/`5xx`.
- **NEVER** commit Teams webhook URLs to Git, nest excessive columns (`>3` breaks mobile width!), or skip `wrap: true` (causes silent text truncation!).
- **Verify:** Validate JSON via `json.load`, test in **Adaptive Cards Designer**, and inspect rendered card on Desktop + Mobile Teams.

## References & Template
- [playbook-and-videos.md](./references/playbook-and-videos.md) — Connector EOL migration, card limits, Planner integration & troubleshooting.
- Starter: [`teams_adaptive_card_v14.json`](../../templates/teams_adaptive_card_v14.json)
