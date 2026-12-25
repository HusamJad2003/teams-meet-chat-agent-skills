# Google Meet, Chat Spaces, Card v2 & Backoff Webhooks (`v2.0.0` Production)

Deep guide for **Google Chat Spaces**, **Card v2** webhooks with backoff, **Google Meet** presentation/engagement workflows, built-in **Chat Tasks**, and **Gemini in Chat**. Companion starters: [`templates/google_chat_webhook.gs`](../../../templates/google_chat_webhook.gs) and [`templates/gchat_webhook_card.gs`](../../../templates/gchat_webhook_card.gs).

---

## 1. Google Chat Incoming Webhook Security & Backoff Rules

1. **Webhook URLs Are Passwords:** `https://chat.googleapis.com/v1/spaces/.../messages?key=...&token=...` carries embedded credentials. Read ONLY from `PropertiesService.getScriptProperties()` or env vars — **never commit to Git or print in logs**.
2. **Validate Prefix & Links:** Reject webhooks not starting with `https://chat.googleapis.com/`; allow only `https://` for `onClick.openLink.url`.
3. **Exponential Backoff + Jitter:** Retry ONLY `HTTP 429` and `5xx` (`2s -> 8s -> 30s` + random `0–500 ms` jitter). Fail fast on `400`/`401`/`403`/`404`.
4. **Escape HTML Subset:** Escape `&`, `<`, `>` before inserting dynamic strings into `textParagraph` or `decoratedText` (Google Chat parses a strict HTML subset).
5. **Respect Space Rate Limits:** Keep sustained traffic under **`~1 req/sec` per Space**; batch noisy Sheets edits into a 5-minute digest card.

---

## 2. Card v2 Schema & Threaded Alerts

Always emit **`cardsV2`** (never legacy `cards`):
- `cardId`: unique string (`<= 60` chars).
- `card.header`: `title`, `subtitle`, optional `imageUrl` (`https://`).
- `card.sections[].widgets[]`: prefer **`textParagraph`**, **`decoratedText`** (`topLabel` + `text`), and **`buttonList`** (`openLink`).
- **Threaded Alerts:** Append `&messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD` to the webhook URL and include `"thread": {"threadKey": "incident-1042"}` so follow-up updates stay grouped inside one thread.

---

## 3. Google Meet Operational Recipes (DocxNotebook Distilled)

### A. Picture-in-Picture (PiP) While Presenting `[2pTmVazHxQI]`
1. Start screen share (`Share screen`).
2. Return to the main Google Meet window -> **`3 dots (More options) > Open picture-in-picture`**.
3. Keep the floating participant strip visible over Excel, VS Code, or Slides.

### B. Separate Window to Monitor Chat + Attendees While Presenting `[JtPoQiNa6EI]`
1. Open the Meet call and copy the meeting URL from the address bar.
2. Open a second browser tab, paste the URL, **mute mic & camera** (prevents echo), and click `Join now`.
3. Drag one tab into a side-by-side window (`Chat + People` on one side, presentation content on the other).
4. Click `Present now > A window` (**NOT** Entire Screen — prevents leaking private notifications!).

### C. Polls, Standups & Host Management
- Use **Google Meet Polls** for live decisions and training checkpoints `[-oTidI9d8ow]`.
- Create recurring standups from Google Calendar with `Add Google Meet video conferencing`, explicit IANA timezone (e.g., `Asia/Riyadh` / `UTC+3`), and `Sun–Thu` working week for MENA teams.
- Enable **Host management** for external webinars to restrict screen share, chat spam, and uninvited mic toggles.
- Audit Drive folder ACLs after every recording — Calendar guests often inherit access to recordings!

---

## 4. Google Chat Spaces Productivity Recipes

- **Pin, Rename & Star:** Rename project Spaces cleanly, `Pin` active hubs, and `Star` key decisions for recall `[_Cw9uXfgTLQ]`.
- **Built-in Tasks Inside Spaces:** Create shared task lists with assignees/due dates inside the Space's **Tasks** tab `[6Hr-v4KmnMY]`, `[SQ3wjP5Bz_E]`.
- **Link Chat + Calendar:** Schedule meetings directly from Chat Spaces to keep links and RSVPs contextual `[rN6gexwDzoI]`.
- **Gemini in Google Chat:** Use *Ask Gemini* to catch up on long threads (*"stop the scroll"*), summarize action items, and search linked files `[BWjD9j-2ppU]`, `[kuOHFZcK09k]`, `[z6D-5q8VOtk]`.
- **External Members Governance:** Segregate org-only internal Spaces from external guest Spaces `[CAanllhBZ8c]` (see `teams-meet-governance-channels-and-webinars`).
- **Apps Script + Gemini Automation:** Build quick Workspace triggers connecting Sheets/Forms events to Chat alerts `[5iCcbsaRebA]`.

---

## 5. Arabic RTL Rules for Meet & Chat

- Google Chat auto-detects base direction per paragraph. Put Arabic labels in `decoratedText.topLabel` and LTR IDs/URLs/numbers in `decoratedText.text` to prevent BiDi scrambling.
- For companion Google Sheets dashboards, set `Sheet direction: Right to left` `[N2opj8XzYBY]`; for companion HTML web apps/dialogs, use `<html dir="rtl" lang="ar">` `[1KwFFb_tofY]`.

---

## 6. Troubleshooting Table

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| `HTTP 400 Invalid JSON payload` | Legacy `cards` v1 or unescaped `<` | Switch to `cardsV2` + `escapeCardText_()` |
| `HTTP 403 / 404` | Webhook deleted or rotated token | Regenerate in Space -> `Apps & integrations > Webhooks` |
| `HTTP 429 RESOURCE_EXHAUSTED` | Loop posting `> 1 msg/sec` to same Space | Add `2s -> 8s -> 30s` backoff or batch digest |
| Button opens nothing / rejected | `openLink.url` uses `http://` | Enforce `https://` check (`isHttpsUrl_()`) |
| `Google Sheets API has not been used` | API not enabled in Cloud Console `[KFqx8OmkqVE]` | Enable in Google Cloud Console -> API Library |
| Background trigger hangs on `ui.alert` | UI call inside time-driven trigger `[9e8T71bxCnY]` | Separate silent trigger functions from UI dialogs |
| External contractor sees ops alert | Space allows external members | Move internal alerts to org-only Space `[CAanllhBZ8c]` |
| Echo during split-window Meet | Second tab mic/speakers active `[JtPoQiNa6EI]` | Mute mic & camera before joining second tab |

---

## 7. Verified Video References
- `[2kcOiWkhk7I]` Get to know Google Chat — *Google Workspace* (`133,545`v, EN)
- `[BWjD9j-2ppU]` Save time and work smarter with Gemini in Google Chat — *Google Workspace* (`9,817`v, EN)
- `[kuOHFZcK09k]` Use Gemini in Google Chat: Stop the scroll — *Google Workspace* (`3,258`v, EN)
- `[z6D-5q8VOtk]` Google Chat Complete Tutorial (2026) | Spaces, Huddles & Ask Gemini — *Mang Tech* (`84`v, EN)
- `[SQ3wjP5Bz_E]` Google Chat: Messages, Tasks & Files All in ONE Place — *Simpletivity* (`12,820`v, EN)
- `[6Hr-v4KmnMY]` How to Create Task Lists in Google Chat Built-in Tasks — *AI Mastery* (`1,138`v, EN)
- `[rN6gexwDzoI]` How to Link Google Chat With Google Calendar — *AI Mastery* (`449`v, EN)
- `[CAanllhBZ8c]` How to Manage External Members in Google Chat Spaces — *itGenius* (`10,327`v, EN)
- `[-oTidI9d8ow]` How to Use Google Meet Polls: The Complete Guide — *The Google Tour Guide* (`667`v, EN)
- `[5iCcbsaRebA]` Automate Your Tasks in 5 Minutes: Apps Script + Gemini — *Google Workspace Developers* (`77,061`v, EN)
- `[VqTjJubt0kE]` How to use Gemini AI with Google Workspace — *Simpletivity* (`255,962`v, EN)
- `[UlaX8JHrGfQ]` How to Use Google Chat Bots — *AI Mastery* (`774`v, EN)
- `[lzs3d54MyTc]` How to Use Google Chat Bots (desktop) — *Shortcut Academy* (`198`v, EN)
- DocxNotebook sources cited inline: `[2pTmVazHxQI]`, `[JtPoQiNa6EI]`, `[KFqx8OmkqVE]`, `[9e8T71bxCnY]`, `[N2opj8XzYBY]`, `[1KwFFb_tofY]`.

**Cross-Repo Links:** Use `outlook-gmail-agent-skills` for external email escalations and `excel-agent-skills` to feed structured alert JSON into Teams Workflows or Google Chat.
