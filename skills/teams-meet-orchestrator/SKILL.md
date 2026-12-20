---
name: teams-meet-orchestrator
description: Router and 6-Dim Discovery Gate for Microsoft Teams and Google Meet / Chat Spaces.
---

# teams-meet-orchestrator *(v1.1.0 — Experimental)*

Intake, webhook safety governance, and routing hub for **Microsoft Teams (Channels / Planner / Adaptive Cards / Workflows)** and **Google Meet & Chat Spaces (Card v2 / Bots)**.

> **12-Repo Index:** [`OFFICE_ECOSYSTEM_INDEX.md`](../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md)

## STOP & ASK — 6-Dimension Discovery Gate
STOP before authoring cards, bots, or webhook scripts. Confirm in one concise message (skip ONLY on *"use defaults"*):
1. **Platform:** Microsoft Teams (Power Automate Workflows), Google Chat/Meet, or Dual-Platform?
2. **Channel & ACL Scope:** Public org Space, private project Channel, or external Guest participants?
3. **Notification Type:** One-way alert card, interactive approval/action card, or Planner/Tasks sync?
4. **Rate & Payload Budget:** Events/min (Teams `~28 KB` card cap; Chat `1 req/sec` Space bursts) & dedupe need?
5. **Language & RTL:** EN LTR, Arabic RTL text blocks, or bilingual alert labels?
6. **Secret Storage:** Where will webhook URLs / bot tokens live (env var, Key Vault, `ScriptProperties` — never in Git!)?

## Routing & Core Guards
- **Teams Channels / Adaptive Cards / Workflows / Planner** -> `teams-channels-adaptive-cards-and-planner`.
- **Google Meet / Chat Spaces / Card v2 / Bots** -> `google-meet-chat-spaces-and-bots`.
- **ALWAYS** wrap HTTP webhooks in `2s -> 8s -> 30s` backoff on `429`/`5xx`, keep webhook URLs out of code, and validate JSON schema before posting.
- **Verify:** Post 1 dry-run test card to a sandbox Channel/Space; check mobile wrapping, button URLs, and ACL access.

## References & Templates
- [playbook-and-videos.md](./references/playbook-and-videos.md) — Parity, limits, Connectors deprecation & verified videos.
- Starters: [`teams_adaptive_card_v14.json`](../../templates/teams_adaptive_card_v14.json) · [`google_chat_webhook.gs`](../../templates/google_chat_webhook.gs)
