# AGENTS.md — `teams-meet-chat-agent-skills` (`v1.0.0` Experimental)

Standalone dual-platform skills for **Microsoft Teams & Google Meet / Chat** (works on BOTH Microsoft 365 & Google Workspace!).

- Rules: Always wrap webhooks in exponential backoff (`2s -> 8s -> 30s` on `429`/`5xx`), never hardcode webhook URLs, and audit SharePoint/Drive ACL permissions before sharing bot links.
- Full 12-repo ecosystem: `docs/guides/OFFICE_ECOSYSTEM_INDEX.md`
