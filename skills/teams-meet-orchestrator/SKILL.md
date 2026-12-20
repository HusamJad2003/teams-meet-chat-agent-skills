---
name: teams-meet-orchestrator
description: Router for Microsoft Teams (Channels/Planner/Adaptive Cards) and Google Meet / Chat Spaces.
---

# teams-meet-orchestrator *(v1.0.0 — Experimental)*

Router for Microsoft Teams (Channels/Planner/Adaptive Cards) and Google Meet / Chat Spaces.

## Core Dual-Platform Rules (Microsoft ↔ Google)
Always wrap webhooks in exponential backoff (`2s -> 8s -> 30s` on `429`/`5xx`), never hardcode webhook URLs, and audit SharePoint/Drive ACL permissions before sharing bot links.

## Official References & Siblings
- [playbook-and-videos.md](./references/playbook-and-videos.md)
- Ecosystem Index: [`../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md)
