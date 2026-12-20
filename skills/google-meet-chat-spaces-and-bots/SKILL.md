---
name: google-meet-chat-spaces-and-bots
description: Google Meet, Chat Spaces, Card v2 webhooks with backoff, and Workspace bot automation.
---

# google-meet-chat-spaces-and-bots *(v1.1.0 — Experimental)*

Build reliable **Google Chat Spaces** alerts (**Card v2** JSON), **Google Meet** operational workflows, and **Workspace bot / Apps Script** automations with **exponential backoff**.

## When to Use
- Replacing noisy email alerts with Chat Space cards, wiring Sheets/Docs events to Google Chat, or running structured Meet standups.

## Hard Engineering & Security Guards
- **ALWAYS** read `GOOGLE_CHAT_WEBHOOK_URL` from `PropertiesService.getScriptProperties()` (validate `https://chat.googleapis.com/` prefix!), wrap `UrlFetchApp.fetch` in **`2s -> 8s -> 30s` backoff + jitter** on `429`/`5xx`, and escape `<`, `>`, `&` in card text!
- **ALWAYS** keep card payloads concise (`<= 32 KB` practical target), verify `onClick.openLink.url` starts with `https://`, and audit Space membership (external guests vs org-only!).
- **NEVER** hardcode webhook URLs or API tokens in `.gs`/`.py`/`.json`, spam a single Space faster than **`~1 req/sec`** sustained, or ignore HTTP `4xx` non-retryable payload errors.
- **Verify:** Test webhook delivery against a private sandbox Space, trigger a `429` unit check, and inspect Arabic RTL rendering on web + mobile.

## References & Template
- [playbook-and-videos.md](./references/playbook-and-videos.md) — Card v2 schema, rate limits, Meet recording/Gemini notes & troubleshooting.
- Starter: [`google_chat_webhook.gs`](../../templates/google_chat_webhook.gs)
