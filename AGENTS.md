# AGENTS.md — `teams-meet-chat-agent-skills` (`v1.1.0` Experimental)

Standalone dual-platform skills for **Microsoft Teams & Google Meet / Chat Spaces**.

- **STOP & ASK FIRST:** Run the 6-Dim Discovery Gate in `skills/teams-meet-orchestrator/SKILL.md` before drafting cards, bots, or webhook code (skip only on *"use defaults"*).
- **Rules:** Use **Teams Workflows** (not retired O365 Connectors!), Adaptive Card `v1.4` (`<=28 KB`, `wrap: true`), Chat `cardsV2`, `2s -> 8s -> 30s` backoff on `429`/`5xx`, zero webhook URLs/secrets in Git, audit ACLs.
- **Starters:** `templates/teams_adaptive_card_v14.json` · `templates/google_chat_webhook.gs`
- **Ecosystem (12 repos):** `docs/guides/OFFICE_ECOSYSTEM_INDEX.md`
