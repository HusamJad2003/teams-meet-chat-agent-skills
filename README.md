# Microsoft Teams & Google Meet / Chat — Agent Skills (`v1.0.0` Experimental)

> **Dual-Platform Standalone Repo (`v1.0.0` — Experimental / Preview):** Built to work seamlessly across **BOTH Microsoft 365 AND Google Workspace** — distilled from **`121` verified YouTube videos (`83` EN / `38` AR)** via `YouTube Data API v3` (metadata & chapters only).

## Skills (`3`)
| # | Skill | Purpose |
| :-: | :--- | :--- |
| 1 | [`teams-meet-orchestrator`](skills/teams-meet-orchestrator/SKILL.md) | Router for Microsoft Teams (Channels/Planner/Adaptive Cards) and Google Meet / Chat Spaces. |
| 2 | [`teams-channels-adaptive-cards-and-planner`](skills/teams-channels-adaptive-cards-and-planner/SKILL.md) | Teams Channels, Adaptive Cards v1.4 JSON webhooks, Planner integration & meeting recap action tables. |
| 3 | [`google-meet-chat-spaces-and-bots`](skills/google-meet-chat-spaces-and-bots/SKILL.md) | Google Chat Card v2 webhooks, Spaces, Meet transcripts/Gemini recaps & exponential backoff on HTTP 429. |

## Core Rules & OSS References
Always wrap webhooks in exponential backoff (`2s -> 8s -> 30s` on `429`/`5xx`), never hardcode webhook URLs, and audit SharePoint/Drive ACL permissions before sharing bot links.

**OSS & Official:** `OfficeDev` Teams Toolkit · `googleworkspace/add-ons-samples`

## Connected 12-Repo Office Ecosystem
See [`docs/guides/OFFICE_ECOSYSTEM_INDEX.md`](docs/guides/OFFICE_ECOSYSTEM_INDEX.md) — links to **Excel/Sheets (`28`)**, **PowerPoint/Slides (`27`)**, **Access/SharePoint (`12`)**, plus all 9 standalone dual-platform repos!

## Install (`-Lean`)
```powershell
git clone https://github.com/HusamJad2003/teams-meet-chat-agent-skills.git
cd teams-meet-chat-agent-skills
.\scripts\install-skills.ps1 -Lean -Force
```

## Research Catalog
- [`data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv`](data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv) (`121` videos)

MIT License © 2026 **Husam Jad** · `husam.jad@outlook.com`

> **Guide PDF (EN + AR RTL):** [`docs/teams-meet-chat-agent-skills_Guide.pdf`](docs/teams-meet-chat-agent-skills_Guide.pdf)
