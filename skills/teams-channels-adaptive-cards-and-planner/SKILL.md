---
name: teams-channels-adaptive-cards-and-planner
description: Teams Channels, Adaptive Cards v1.4 JSON webhooks, Planner integration & meeting recap action tables.
---

# teams-channels-adaptive-cards-and-planner *(v1.0.0 — Experimental)*

Teams Channels, Adaptive Cards v1.4 JSON webhooks, Planner integration & meeting recap action tables.

## Core Dual-Platform Rules (Microsoft ↔ Google)
Always wrap webhooks in exponential backoff (`2s -> 8s -> 30s` on `429`/`5xx`), never hardcode webhook URLs, and audit SharePoint/Drive ACL permissions before sharing bot links.

## Official References & Siblings
- [playbook-and-videos.md](./references/playbook-and-videos.md)
- Ecosystem Index: [`../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md)
