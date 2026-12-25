# AGENTS.md — `teams-meet-chat-agent-skills` (`v2.1.0` Production)

Standalone dual-platform agent skills (`6` ultra-lean skills) for **Microsoft Teams**, **Google Meet**, and **Google Chat Spaces** — built around **branded 15-second decision cards** and **anti-notification-spam signal craft**.

- **STOP & ASK FIRST:** Run the **5 High-Impact Collaboration & Signal Questions** in `skills/teams-meet-orchestrator/SKILL.md` (15-sec action · Signal-to-noise & SLA · Brand & severity grammar · Trust boundary & ACL · Decision-to-archive flow) before drafting cards, workflows, recaps, or bots (skip only on *"use defaults"*).
- **Routing (`6` Skills):**
  1. `teams-meet-orchestrator` — Intake, 5-question Signal Craft Gate, Context Adaptation Matrix & routing hub.
  2. `teams-channels-adaptive-cards-and-planner` — Standard channels, Card `v1.4`, Loop, New Planner & channel email.
  3. `google-meet-chat-spaces-and-bots` — Meet PiP/split-window/polls, Chat Spaces, `cardsV2` & built-in Tasks.
  4. `teams-meet-ai-copilot-recaps-and-facilitator` — Copilot, Intelligent Recap, Facilitator, Gemini Meet notes, decision-first recaps & local ASR (`Parakeet 0.6v3`).
  5. `teams-chat-workflows-webhooks-and-bots` — Branded Power Automate Workflows (replacing retired O365 Connectors), Card `v1.5` approvals, n8n error flows & Chat Apps Script bots.
  6. `teams-meet-governance-channels-and-webinars` — Standard/Private/Shared channels, SharePoint mapping, Town Halls, Webinars, Breakouts & external/guest governance.
- **Core Guards:** One card = one 15-sec decision; severity = text badge + style (`attention`/`warning`/`good`/`accent`); Teams Workflows (not retired O365 Connectors); Adaptive Card `<= 28 KB` (`wrap: true`); Chat `cardsV2` (`<= 32 KB`, `~1 req/sec`, `threadKey`); `2s -> 8s -> 30s` jittered backoff on `429`/`5xx`; zero webhook URLs/secrets in Git; audit SharePoint/Drive ACLs; Window Share only.
- **Templates:** `templates/teams_adaptive_card_v14.json` · `templates/teams_adaptive_card_approval.json` · `templates/google_chat_webhook.gs` · `templates/gchat_webhook_card.gs`
- **Reference Docs:** `docs/DOCXNOTEBOOK_DISTILLED_PLAYBOOK.md` · `docs/guides/OFFICE_ECOSYSTEM_INDEX.md`
