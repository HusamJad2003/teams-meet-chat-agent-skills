---
name: teams-meet-orchestrator
description: Router, 5-question Signal Craft Gate, and brand-first 15-second decision governance for Teams, Meet, and Chat.
---

# teams-meet-orchestrator *(v2.1.0 — Production)*

Branded **15-second decision** intake, signal-to-noise governance, and routing hub for **Microsoft Teams**, **Google Meet**, and **Google Chat Spaces**.

> **Docs:** [`DOCXNOTEBOOK_DISTILLED_PLAYBOOK.md`](../../docs/DOCXNOTEBOOK_DISTILLED_PLAYBOOK.md) · [`OFFICE_ECOSYSTEM_INDEX.md`](../../docs/guides/OFFICE_ECOSYSTEM_INDEX.md)

## STOP & ASK — 5 High-Impact Collaboration & Signal Questions
Ask before authoring cards, workflows, recaps, or bots (skip ONLY on *"use defaults"*):
1. **15-Second Human Action:** Approve, Escalate, Triage, or Executive Recap?
2. **Signal-to-Noise & SLA:** Who gets paged vs. silent log, and what dedupe window applies?
3. **Brand & Severity Grammar:** Logo URL/palette + severity mapping (`attention`/`warning`/`good`/`accent`) for cards, webinars, or recaps?
4. **Trust Boundary & ACL:** Internal-only channel/Space or external guests / shared channels?
5. **Decision-to-Archive Flow:** Where do outcomes land (Planner, Jira, SharePoint, Drive)?
*Auto-Inference:* If omitted, default to internal-only, 15-min dedupe digest, `accent`/`warning` badges, Planner/SharePoint archive, and secret-free placeholders.

## Anti-Notification-Spam Craft Gate
- One card = **one clear decision** (headline + SLA + `<= 6` compact `FactSet` rows + CTA).
- Mute noisy bot channels by default; batch bursts into digests (`<= 1 msg/sec` in Chat); thread updates via `threadKey`.

## Routing (`6` Skills)
- Channels, Card `v1.4` & Planner -> `teams-channels-adaptive-cards-and-planner`
- Meet, Chat Spaces & `cardsV2` -> `google-meet-chat-spaces-and-bots`
- Copilot, Recap, Facilitator & Gemini -> `teams-meet-ai-copilot-recaps-and-facilitator`
- Workflows, `v1.5` Approvals & Bots -> `teams-chat-workflows-webhooks-and-bots`
- Governance, Webinars & Breakouts -> `teams-meet-governance-channels-and-webinars`

## Universal Guards & Starters
- Power Automate Workflows (not retired O365 Connectors); Chat `cardsV2`; `2s -> 8s -> 30s` jittered backoff; secrets in Key Vault/`ScriptProperties`.
- Ref: [playbook-and-videos.md](./references/playbook-and-videos.md) (Context Adaptation Matrix & Parity)
- Starters: [`v1.4`](../../templates/teams_adaptive_card_v14.json) · [`v1.5`](../../templates/teams_adaptive_card_approval.json) · [`gchat-base`](../../templates/google_chat_webhook.gs) · [`gchat-v2.1`](../../templates/gchat_webhook_card.gs)
