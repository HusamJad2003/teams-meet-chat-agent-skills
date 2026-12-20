# Microsoft Teams & Google Meet / Chat Spaces — Agent Skills (`v1.1.0` Experimental)

> **Dual-Platform Standalone Repo (`v1.1.0` — Experimental / Preview):** Channel governance, **Power Automate Workflows** migration (replacing deprecated O365 Connectors), **Adaptive Cards v1.4**, **Google Chat Card v2** webhooks with exponential backoff, and **New Planner** sync — distilled from **`121` verified YouTube videos (`83` EN / `38` AR)**.

> **Guide PDF (EN + AR RTL):** [`docs/teams-meet-chat-agent-skills_Guide.pdf`](docs/teams-meet-chat-agent-skills_Guide.pdf)

## What's New in `v1.1.0`
- Added **STOP & ASK 6-Dimension Discovery Gate** inside `teams-meet-orchestrator`.
- Expanded all 3 `references/playbook-and-videos.md` guides (`>= 4.6 KB` each) with official payload/rate limits, Connectors EOL migration, Card v2 threaded alerts, Arabic RTL tips, and troubleshooting tables.
- Added 2 syntax-verified, secret-free starter templates under `templates/`.

## Skills (`3`)
| # | Skill | Purpose |
| :-: | :--- | :--- |
| 1 | [`teams-meet-orchestrator`](skills/teams-meet-orchestrator/SKILL.md) | Router + 6-Dim Discovery Gate + webhook security governance. |
| 2 | [`teams-channels-adaptive-cards-and-planner`](skills/teams-channels-adaptive-cards-and-planner/SKILL.md) | Teams channels, Workflows webhooks, Adaptive Cards `v1.4` & New Planner boards. |
| 3 | [`google-meet-chat-spaces-and-bots`](skills/google-meet-chat-spaces-and-bots/SKILL.md) | Google Meet, Chat Spaces, Card v2 backoff webhooks & Workspace bots. |

## Starter Templates (`templates/`)
| Template | Runtime | Verified Check | Purpose |
| :--- | :--- | :--- | :--- |
| [`templates/teams_adaptive_card_v14.json`](templates/teams_adaptive_card_v14.json) | Teams Adaptive Card `v1.4` | `json.load` valid | Reusable alert card with `FactSet`, `wrap: true`, and `Action.OpenUrl` placeholders. |
| [`templates/google_chat_webhook.gs`](templates/google_chat_webhook.gs) | Google Apps Script V8 | `node` `vm.Script` | `cardsV2` builder, `ScriptProperties` URL guard, HTML escaping & `2s -> 8s -> 30s` backoff. |

## Core Rules & OSS References
Always migrate away from retired Office 365 Connectors to Power Automate Workflows, wrap webhooks in exponential backoff (`2s -> 8s -> 30s` on `429`/`5xx`), never hardcode webhook URLs, and audit SharePoint/Drive ACLs before posting bot links.

**OSS & Official:** `OfficeDev` Teams Toolkit · `googleworkspace/add-ons-samples`

## Connected 12-Repo Office Ecosystem
See [`docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](docs/guides/OFFICE_ECOSYSTEM_INDEX.md) — links to **Excel/Sheets (`28`)**, **PowerPoint/Slides (`27`)**, **Access/SharePoint (`12`)**, plus all 9 standalone dual-platform repos.

## Install (`-Lean`)
```powershell
git clone https://github.com/HusamJad2003/teams-meet-chat-agent-skills.git
cd teams-meet-chat-agent-skills
.\\scripts\\install-skills.ps1 -Lean -Force
```

## Research Catalog
- [`data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv`](data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv) (`121` videos)

MIT License © 2026 **Husam Jad** · `husam.jad@outlook.com`
