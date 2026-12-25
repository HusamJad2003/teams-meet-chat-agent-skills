---
name: teams-chat-workflows-webhooks-and-bots
description: Branded Power Automate Workflows, Adaptive Cards v1.5 approvals, Google Chat Apps Script bots, and alert pipelines.
---

# teams-chat-workflows-webhooks-and-bots *(v2.1.0 — Production)*

Ship **branded 15-second decision cards**, **Power Automate Workflows** (replacing retired O365 Connectors), **Adaptive Cards v1.5 approvals**, **Google Chat `cardsV2` bots**, and **n8n** error flows.

## When to Use
- Migrating retired `*.webhook.office.com` Connectors to **Power Automate Workflows**.
- Designing incident war-room alerts, executive approval cards, Forms->Teams alerts, or Apps Script Chat bots.

## 15-Second Decision Card & Anti-Spam Rules
- **Lead with the decision:** Brand logo + `[SEVERITY]` badge (`attention`/`warning`/`good`/`accent`) + 1-line **Action Needed** + **SLA / Delay Impact** + `<= 6` compact `FactSet` rows + CTA.
- **Suppress noise:** Separate silent audit logs from paged alerts, enforce dedupe windows, group updates by `threadKey` (Chat), and **update approval cards in place** after a decision.

## Hard Engineering & Security Guards
- **ALWAYS** use **Power Automate Workflows** (`<= 28 KB` Teams / `<= 32 KB` Chat, `"wrap": true`, split flows `> 100 s`).
- **ALWAYS** load webhook URLs and optional `BRAND_LOGO_URL` from **Key Vault, env vars, or `PropertiesService.getScriptProperties()`** — NEVER hardcode URLs/tokens in Git!
- **ALWAYS** wrap HTTP calls in **`2s -> 8s -> 30s` jittered backoff** on `429`/`5xx`, validate `https://` CTA links, and escape `&`, `<`, `>` in Chat HTML.
- **NEVER** call `ui.alert` in Apps Script background triggers or exceed `~1 req/sec` per Space.
- **Verify:** `json.load` all `.json`, `node vm.Script` all `.gs`, dry-run in a private sandbox channel/Space.

## Reference & Starters
- [workflows-adaptive-cards-and-gchat-bots.md](./references/workflows-adaptive-cards-and-gchat-bots.md)
- Templates: [`teams_adaptive_card_approval.json`](../../templates/teams_adaptive_card_approval.json) · [`gchat_webhook_card.gs`](../../templates/gchat_webhook_card.gs)
