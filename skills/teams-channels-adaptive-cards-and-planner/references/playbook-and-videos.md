# Teams Channels, Adaptive Cards v1.4, Loop & New Planner (`v2.0.0` Production)

Production guide for **Microsoft Teams** channel architecture, **Adaptive Cards v1.4**, **Loop** meeting workspaces, **New Planner** (including Planner Agent), and Teams-to-SharePoint hygiene. Companion starter: [`templates/teams_adaptive_card_v14.json`](../../../templates/teams_adaptive_card_v14.json).

---

## 1. Office 365 Connectors EOL -> Power Automate Workflows (Quick Path)

Legacy **Office 365 Incoming Webhook Connectors** (`*.webhook.office.com`) are deprecated/retiring.
1. Target Channel `...` -> **`Workflows`**.
2. Pick **`Post to a channel when a webhook request is received`**.
3. Save the HTTPS Workflow URL inside Key Vault / env var / `ScriptProperties` (**never in Git**).
4. Pass `attachments[].content` Adaptive Card JSON (`version: "1.4"`).
5. Handle `HTTP 429` (`Retry-After`) and `5xx` with jittered exponential backoff (`2s -> 8s -> 30s`).

*For approval cards (`v1.5`), OData filters, Forms triggers, and n8n/bot error routing, see `teams-chat-workflows-webhooks-and-bots`.*

---

## 2. Adaptive Card v1.4 Engineering Rules

- **Pin `"version": "1.4"`** for reliable rendering across Windows, macOS, Web, iOS, and Android.
- **Always set `"wrap": true`** on every `TextBlock` so English and Arabic titles never truncate with `...`.
- **Prefer `FactSet`** for key/value fields (`System`, `Severity`, `Owner`, `Timestamp`) instead of `>3`-column `ColumnSet` tables.
- **Use `"bleed": true`** carefully on top `Container` header banners with `"style": "emphasis"`.
- **Never rely on color alone** for severity/status — include explicit text badges (`[CRITICAL]`, `[RESOLVED]`).
- **Action URL Guard:** Allow only `https://` URLs inside `Action.OpenUrl`.
- **Payload Ceiling:** Keep JSON **`<= 28 KB`**; truncate stack traces and link to the full log/runbook.
- **Arabic RTL Considerations:** Keep ticket IDs, HTTP codes, and ISO timestamps isolated on dedicated `FactSet` rows so mixed BiDi text never scrambles numbers or punctuation.

---

## 3. Channel Hygiene, Email Forwarding & Code Snippets

From the DocxNotebook distilled playbooks:
- **Pin & Name Channels Clearly:** `Pin` critical project channels for instant access; never leave generic names `[_Cw9uXfgTLQ]`.
- **Forward Email into a Channel:** `Teams > Channel > ... > Get email address` -> forward Outlook email (with attachments) so discussions happen openly in-channel instead of fragmented reply-all chains `[_Cw9uXfgTLQ]`.
- **Save / Flag Important Messages:** Bookmark reference decisions via `Saved` / `Flag` for fast retrieval `[_Cw9uXfgTLQ]`.
- **Format Code Safely:** Always paste code blocks using Teams **`Code snippet`** rather than plain chat text `[guKm__tK0RU]`.
- **Readability & Theme:** `Settings > General > Theme > Dark` `[P-UUdQRZKOA]` and `Appearance > Chat density > Comfy` `[VAuLbs0isBo]`.
- **Teams Channel Agent:** Enable the dedicated Copilot **Teams Channel Agent** where licensed to summarize channel threads and status `[KMc9OhOgKOA]`.

---

## 4. Channel Architecture & New Planner + Loop Pattern

| Channel Pattern | Visibility | Backing Storage / Apps | Best Practice |
| :--- | :--- | :--- | :--- |
| `01-Announcements` | Standard (moderated) | Read-only SharePoint docs | Restrict posting to Owners |
| `02-Operations-Alerts` | Standard (muted by default) | Workflow webhook cards | Isolate automated alerts from human chat |
| `03-Project-<Code>` | Standard / Private | SharePoint + **New Planner** + **Loop** | Track `Backlog` / `Doing` / `Blocked` / `Done` |
| `99-Executive-Private` | Private / Shared | Isolated SharePoint site | Audit guest/external access quarterly |

### New Planner + Loop + To Do Workflow
1. Add the **Planner** tab inside `03-Project-<Code>` (`+` -> **Planner**). Assign owner, due date, priority, and bucket `[r3dpzqttDuA]`, `[w1tZgeUxctk]`, `[qH7aKS5HWAk]`.
2. Sync personal assignments across **Teams + Outlook + To Do** so owners see one unified task list `[Wo23ILR3sSk]`.
3. Pair **Microsoft Loop** components (`Meeting Notes`, task tables, decision logs) inside Teams chat/Outlook — edits sync in real time `[I3w1enD28XY]`, `[DvqBVcNNA_o]`.
4. Use the **Planner Agent** (when licensed) to generate/organize tasks from project goals `[cxSjZKoqeU8]`, `[1wgyaDujC0U]`.
5. **Scale Limit:** Standard Planner excels for day-to-day buckets; for `>500–3,000` interdependent tasks with baselines/critical path, escalate to `project-planner-agent-skills`.

---

## 5. Forms -> Teams Notification Recipe (Quick Reference)
1. Power Automate template: `Notify the team when a new response is submitted` `[NGq5s9AACC0]`.
2. Trigger: `When a new response is submitted` -> select Form (e.g., *Request for Information*).
3. Inside `Apply to each`: `Get response details` using `Response ID`.
4. Action: `Post message in a chat or channel` (or Adaptive Card v1.4) targeting `Team > Channel` with dynamic fields.

---

## 6. Troubleshooting Table

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| Webhook returns `410 Gone` / fails | Retired Office 365 Connector | Recreate via **Teams Workflows** template |
| Card blank / unsupported version | Schema > `1.4` or invalid JSON | Validate via `json.load` + pin `"version": "1.4"` |
| Title truncated with `...` | Missing `"wrap": true` | Add `"wrap": true` to every `TextBlock` |
| `HTTP 413 Payload Too Large` | Card JSON exceeds `~28 KB` | Truncate summary + link runbook URL |
| `HTTP 429 Too Many Requests` | Unthrottled alert loop | Digest batching + `2s -> 8s -> 30s` backoff |
| `Open Record` -> Access Denied | SharePoint ACL mismatch | Grant Channel/Viewer group access before posting |
| Email not appearing in Channel | Channel email disabled by policy | Enable in Teams Admin / re-copy `Get email address` |

---

## 7. Verified Video References
- `[VDDPoYOQYfM]` Microsoft Teams Tutorial in 10 min — *Kevin Stratvert* (`3,611,347`v, EN)
- `[z6IUiamE3-U]` How to Use Microsoft Teams Effectively — *Leila Gharani* (`2,135,826`v, EN)
- `[r3dpzqttDuA]` How to use the NEW Microsoft Planner in Teams — *Teacher's Tech* (`882,888`v, EN)
- `[w1tZgeUxctk]` How to Use the NEW Microsoft Planner in Microsoft Teams — *Scott Brant* (`62,803`v, EN)
- `[vbRKlqNJP98]` Master Project Management with Teams, Planner, Loop & More — *Bulb Digital* (`85,802`v, EN)
- `[DvqBVcNNA_o]` Meeting Notes Made Easy with Loop and Microsoft Teams — *Scott Brant* (`80,607`v, EN)
- `[cxSjZKoqeU8]` How to Use the NEW Planner Agent in Microsoft Planner — *Office Skills with Amy* (`25,502`v, EN)
- `[KMc9OhOgKOA]` Teams Channel Agent: Copilot agent dedicated to channels — *M365 Tips* (`1,739`v, EN)
- `[hceM4FnYv7Y]` How to Use Microsoft Teams Channels — *Axiom* (`91,631`v, EN)
- `[EIMZl_Ef8dE]` شرح كامل تطبيق Microsoft teams خطوة بخطوة 2025 — *ميزة - Miza* (`634,296`v, AR)
- `[RVhhCNV2-QA]` شرح برنامج مايكروسوفت تيمز بالكامل — *ALMUNTHIR SAFFAN* (`377,569`v, AR)
- Additional DocxNotebook sources cited inline: `[_Cw9uXfgTLQ]`, `[guKm__tK0RU]`, `[NGq5s9AACC0]`, `[I3w1enD28XY]`, `[Wo23ILR3sSk]`, `[P-UUdQRZKOA]`, `[VAuLbs0isBo]`, `[qH7aKS5HWAk]`, `[1wgyaDujC0U]`.
