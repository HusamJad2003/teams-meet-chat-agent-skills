---
name: google-meet-chat-spaces-and-bots
description: Google Chat Card v2 webhooks, Spaces, Meet transcripts/Gemini recaps & exponential backoff on HTTP 429.
---

# google-meet-chat-spaces-and-bots *(v1.0.0 — Experimental)*

Google Chat Card v2 webhooks, Spaces, Meet transcripts/Gemini recaps & exponential backoff on HTTP 429.

## Core Dual-Platform Rules (Microsoft ↔ Google)
Always wrap webhooks in exponential backoff (`2s -> 8s -> 30s` on `429`/`5xx`), never hardcode webhook URLs, and audit SharePoint/Drive ACL permissions before sharing bot links.

## Official References & Siblings
- [playbook-and-videos.md](./references/playbook-and-videos.md)
- Ecosystem Index: [`../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md)
