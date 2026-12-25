---
name: google-meet-chat-spaces-and-bots
description: Google Meet workflows, Chat Spaces, Card v2 webhooks with backoff, built-in Tasks, and Workspace bots.
---

# google-meet-chat-spaces-and-bots *(v2.0.0 — Production)*

Build reliable **Google Chat Spaces** alerts (**Card v2** JSON), **Google Meet** meeting workflows (PiP, split-window sharing, polls), and **Workspace / Apps Script** automations.

## When to Use
- Replacing noisy email alerts with Chat Space cards, running structured Meet sessions, or connecting Spaces with Drive, Calendar, and Chat Tasks.
- For **Gemini meeting notes**, route to `teams-meet-ai-copilot-recaps-and-facilitator`; for **Apps Script bots / approval flows**, route to `teams-chat-workflows-webhooks-and-bots`; for **external member governance**, route to `teams-meet-governance-channels-and-webinars`.

## Hard Engineering & Security Guards
- **ALWAYS** load `GOOGLE_CHAT_WEBHOOK_URL` from `PropertiesService.getScriptProperties()` (validate `https://chat.googleapis.com/` prefix), wrap `UrlFetchApp.fetch` in **`2s -> 8s -> 30s` jittered backoff** on `429`/`5xx`, and escape `&`, `<`, `>` in card text.
- **ALWAYS** emit **`cardsV2`** (never deprecated v1 `cards`), keep payloads **`<= 32 KB`**, enforce `https://` on `openLink.url`, and use deterministic `threadKey` for incident updates.
- **NEVER** commit webhook URLs/tokens, exceed **`~1 req/sec`** sustained per Space, or share Meet recordings without checking Drive/Calendar ACLs.
- **Verify:** Test in a private sandbox Space, confirm `429` retry handling, and check Arabic RTL rendering on web + mobile.

## References & Templates
- [playbook-and-videos.md](./references/playbook-and-videos.md)
- Starters: [`google_chat_webhook.gs`](../../templates/google_chat_webhook.gs) · [`gchat_webhook_card.gs`](../../templates/gchat_webhook_card.gs)
