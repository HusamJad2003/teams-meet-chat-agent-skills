# Google Meet, Chat Spaces, Card v2 & Backoff Webhooks (`v1.1.0` Experimental)

Deep guide for **Google Chat Space webhooks** (**Card v2** JSON), **Google Meet** meeting workflows, **Gemini Workspace notes**, and production-safe **exponential backoff + escaping**. Companion starter: [`templates/google_chat_webhook.gs`](../../../templates/google_chat_webhook.gs).

---

## 1. Google Chat Incoming Webhook Security & Backoff Rules

1. **Treat Webhook URLs as Passwords:** Incoming Space URLs (`https://chat.googleapis.com/v1/spaces/.../messages?key=...&token=...`) carry embedded auth tokens! Store ONLY in `PropertiesService.getScriptProperties()` or environment secrets — **never commit to Git or paste in logs!**
2. **Validate Prefix & Target URLs:** Reject any webhook not starting with `https://chat.googleapis.com/`, and validate every card button `openLink.url` starts with `https://`.
3. **Exponential Backoff + Jitter:** Retry **only** `HTTP 429` and `5xx` (`2s -> 8s -> 30s`, plus random `0–500 ms` jitter). Fail fast on `400`/`401`/`403`/`404` so broken schemas don't stall triggers.
4. **Sanitize Card Text:** Escape `&`, `<`, `>` in dynamic text strings — Google Chat renders a strict HTML subset inside `textParagraph`, so raw `<script>` or malformed `<` breaks card rendering!
5. **Respect Space Rate Limits:** Stay under **`~1 req/sec` sustained** per Space; roll high-frequency spreadsheet edits into a 5-minute digest card!

---

## 2. Card v2 Schema Essentials (vs. Deprecated Card v1)

Always emit **`cardsV2`** (never legacy `cards` v1):
- `cardId`: unique short ID (`<= 60` chars).
- `card.header`: `title`, `subtitle` (optional `imageUrl` with `https://` public/accessible asset).
- `card.sections[].widgets[]`: prefer **`textParagraph`**, **`decoratedText`** (`topLabel` + `text`), and **`buttonList`** (`openLink`).
- **Threaded Alerts:** Append `&messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD` + `"thread": {"threadKey": "incident-1042"}` so follow-up recoveries stay cleanly grouped inside one thread!

---

## 3. Google Meet Operational Workflows

- **Recurring Standups:** Create from Google Calendar with `Add Google Meet video conferencing`, explicitly setting IANA timezone (`Asia/Riyadh` / `UTC+3`) and `Sun–Thu` working week for MENA teams.
- **Notes & Recordings:** Pair Gemini `"Take notes for me"` (or manual Docs template) with Drive folder ACL review — recordings inherit Calendar guest permissions if shared carelessly!
- **Co-Host & Lobby Controls:** Enable `Host management` for external webinars to lock screen sharing and chat noise.
- **Arabic RTL in Meet/Chat:** Google Chat auto-detects base direction per paragraph; isolate English error codes/URLs inside clean lines (`decoratedText.topLabel` = label, `text` = value) so BiDi never scrambles numbers.

---

## 4. Troubleshooting Table

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| `HTTP 400 Invalid JSON payload` | Using legacy `cards` syntax or unescaped `<` | Switch to `cardsV2` + run `escapeCardText_()` |
| `HTTP 403 / 404` | Webhook deleted or rotated token | Regenerate in Space → `Apps & integrations > Webhooks` |
| `HTTP 429 RESOURCE_EXHAUSTED` | Posting loop > `1 msg/sec` to same Space | Add `2s -> 8s -> 30s` backoff or batch into digest |
| Button opens nothing / rejected | `openLink.url` uses `http://` or invalid URL | Enforce `https://` check (`isHttpsUrl_()`) |
| External contractor sees confidential alert | Space configured with External access | Isolate internal ops alerts in org-only Space |
| Arabic & ticket ID scramble on same line | Mixed BiDi run | Put ID/value inside separate `decoratedText` widget |

---

## 5. Top Verified YouTube Videos (Google Workspace, Meet & Chat)
- [How to use Gemini AI with Google Workspace](https://www.youtube.com/watch?v=VqTjJubt0kE) — *Simpletivity with Scott Friesen* (`255,962`v, EN)
- [How to Use Google Gemini AI (Full Tutorial)](https://www.youtube.com/watch?v=PDMcpthR88U) — *Kevin Stratvert* (`439,762`v, EN)
- [How To Use Gems in Gemini to Save Time with AI](https://www.youtube.com/watch?v=yO01B8OoXfo) — *Dean Stokes* (`203,330`v, EN)
- [طريقة عمل اجتماع على مايكروسوفت تيمز](https://www.youtube.com/watch?v=2GioD8MQdX8) — *قدري المنشاوي* (`367,277`v, AR)

**Cross-Repo Links:** Use `outlook-gmail-agent-skills` for external email escalations and `excel-agent-skills` (`ExportAlertsToJson.ts`) to feed structured alert JSON into Teams Workflows or Google Chat.
