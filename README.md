# Microsoft Teams & Google Meet / Chat Spaces — Agent Skills (`v2.1.0` Production)

> **Dual-Platform Standalone Repo (`v2.1.0` — Production):** **`6` ultra-lean agent skills**, **branded 15-second decision cards**, **5 High-Impact Collaboration & Signal Questions**, **Context Adaptation Matrix**, **Power Automate Workflows** (replacing retired O365 Connectors), **Adaptive Cards `v1.4` & `v1.5` approvals**, **Google Chat `cardsV2`** threaded backoff webhooks, **Copilot / Facilitator / Gemini Meet recaps**, and **`4` verified secret-free starter templates**.

> **Docs:** [`DOCXNOTEBOOK_DISTILLED_PLAYBOOK.md`](docs/DOCXNOTEBOOK_DISTILLED_PLAYBOOK.md) · **Guide PDF (EN + AR RTL):** [`docs/teams-meet-chat-agent-skills_Guide.pdf`](docs/teams-meet-chat-agent-skills_Guide.pdf)

## What's New in `v2.1.0` Production
- **Branded 15-Second Decision Templates:**
  - `templates/teams_adaptive_card_approval.json` (`v1.5`) upgraded with brand logo banner placeholder, executive decision headline, 15-second action + SLA callout, compact `FactSet`, severity styling map (`attention`/`warning`/`good`/`accent`), and RTL-safe `wrap: true`.
  - `templates/gchat_webhook_card.gs` upgraded with optional `BRAND_LOGO_URL` / `BRAND_NAME` from `ScriptProperties`, accessible severity badge grammar, and 15-second action summary layout with `threadKey` + jittered `2s -> 8s -> 30s` backoff.
- **5 High-Impact Collaboration & Signal Questions** replacing legacy intake forms, plus **1-line Auto-Inference**.
- **Context Adaptation Matrix & Anti-Notification-Spam Craft Gate** inside `teams-meet-orchestrator` covering Incident War-Room Alerts, Executive Approval Cards, Client Webinars/Town Halls, and Daily Ops Standup Recaps.
- Built on the `v2.0.0` DocxNotebook foundation (`939/965` ready in DB = `97.3%`; `804` header-counted playbook sources across 4 parts: `254 + 261 + 249 + 40`, `844` queued URLs; `196` unique master playbook video IDs) + `121` verified YouTube catalog entries (`83` EN / `38` AR).

## Skills (`6`)
| # | Skill | Purpose |
| :-: | :--- | :--- |
| 1 | [`teams-meet-orchestrator`](skills/teams-meet-orchestrator/SKILL.md) | Router (all 6 skills), 5-Question Signal Craft Gate, Context Matrix & parity reference. |
| 2 | [`teams-channels-adaptive-cards-and-planner`](skills/teams-channels-adaptive-cards-and-planner/SKILL.md) | Teams channels, Adaptive Cards `v1.4`, Loop notes, channel email & New Planner boards. |
| 3 | [`google-meet-chat-spaces-and-bots`](skills/google-meet-chat-spaces-and-bots/SKILL.md) | Google Meet PiP/split-window/polls, Chat Spaces, `cardsV2` backoff webhooks & Tasks. |
| 4 | [`teams-meet-ai-copilot-recaps-and-facilitator`](skills/teams-meet-ai-copilot-recaps-and-facilitator/SKILL.md) | Copilot, Intelligent Recap, Facilitator, Gemini Meet notes & decision-first recaps. |
| 5 | [`teams-chat-workflows-webhooks-and-bots`](skills/teams-chat-workflows-webhooks-and-bots/SKILL.md) | Branded Power Automate Workflows (EOL migration), `v1.5` approvals, n8n & Chat bots. |
| 6 | [`teams-meet-governance-channels-and-webinars`](skills/teams-meet-governance-channels-and-webinars/SKILL.md) | Standard/Private/Shared channels, SharePoint mapping, Town Halls, Webinars, Breakouts & guests. |

## Starter Templates (`templates/`)
| Template | Runtime | Verified Check | Purpose |
| :--- | :--- | :--- | :--- |
| [`templates/teams_adaptive_card_v14.json`](templates/teams_adaptive_card_v14.json) | Teams Adaptive Card `v1.4` | `json.load` valid | One-way operational alert card with `FactSet`, `wrap: true` & `Action.OpenUrl`. |
| [`templates/teams_adaptive_card_approval.json`](templates/teams_adaptive_card_approval.json) | Teams Adaptive Card `v1.5` | `json.load` valid | Branded 15-sec approval card with logo banner, SLA callout, severity map, `Input.Text` & Approve/Reject. |
| [`templates/google_chat_webhook.gs`](templates/google_chat_webhook.gs) | Google Apps Script V8 | `node` `vm.Script` | Baseline `cardsV2` sender, `ScriptProperties` URL guard, HTML escaping & backoff. |
| [`templates/gchat_webhook_card.gs`](templates/gchat_webhook_card.gs) | Google Apps Script V8 | `node` `vm.Script` | Branded 15-sec `cardsV2` sender (`BRAND_LOGO_URL`, severity badges, `threadKey`, `32 KB` guard, backoff). |

## Core Rules & Security Hygiene
- One card = one 15-second decision; mute noisy bot channels; dedupe/digest bursts (`<= 1 req/sec` in Google Chat).
- Migrate away from retired **Office 365 Connectors** to **Power Automate Workflows**.
- Wrap outbound webhooks in **`2s -> 8s -> 30s` jittered backoff** on `429`/`5xx`.
- **Zero secrets in Git:** Store webhook URLs/bot tokens/`BRAND_LOGO_URL` in Key Vault, env vars, or `PropertiesService.getScriptProperties()`.
- Audit SharePoint/Drive ACLs before posting links or recordings; share **`A window`** (never Entire Screen); proofread AI recaps.

## Connected 12-Repo Office Ecosystem
See [`docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](docs/guides/OFFICE_ECOSYSTEM_INDEX.md).

## Install (`-Lean` or Full)
```powershell
git clone https://github.com/HusamJad2003/teams-meet-chat-agent-skills.git
cd teams-meet-chat-agent-skills
.\scripts\install-skills.ps1 -Lean -Force
```
Dry-run preview: `.\scripts\install-skills.ps1 -DryRun`

## Research Catalog
- [`data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv`](data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv) (`121` verified videos: `83` EN / `38` AR)
- [`docs/DOCXNOTEBOOK_DISTILLED_PLAYBOOK.md`](docs/DOCXNOTEBOOK_DISTILLED_PLAYBOOK.md) (distilled from 4 DocxNotebook parts / `939/965` DB ready = `97.3%`)

MIT License © 2026 **Husam Jad** · `husam.jad@outlook.com`
