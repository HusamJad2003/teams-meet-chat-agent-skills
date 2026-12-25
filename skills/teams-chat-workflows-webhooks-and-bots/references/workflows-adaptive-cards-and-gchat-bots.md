# Power Automate Workflows, Adaptive Cards v1.5 & Google Chat Bots (`v2.0.0` Production)

Engineering guide for replacing **deprecated Office 365 Connectors**, building **Adaptive Card v1.5** interactive approvals, wiring **Forms / Excel / n8n** triggers, deploying **Copilot Studio** agents, and shipping secret-free **Google Chat Apps Script V8** webhook bots.

Companion templates:
- [`templates/teams_adaptive_card_approval.json`](../../../templates/teams_adaptive_card_approval.json)
- [`templates/gchat_webhook_card.gs`](../../../templates/gchat_webhook_card.gs)

---

## 1. Migrating Retired Office 365 Connectors -> Power Automate Workflows

Microsoft is retiring legacy Office 365 Connectors (`*.webhook.office.com`). Use **Teams Workflows**:
1. Target Channel `...` -> **`Workflows`**.
2. Select **`Post to a channel when a webhook request is received`**.
3. Store the generated HTTPS trigger URL in Key Vault / CI secret / `ScriptProperties` (**bearer credential — never commit!**).
4. Map the incoming JSON payload to `Post card in a chat or channel` (`attachments[].content`).
5. Handle `HTTP 429` (`Retry-After`) and `5xx` with exponential backoff (`2s -> 8s -> 30s` + random `0–500 ms` jitter).
6. **Timeout Guard:** Keep synchronous Power Automate actions under **`100 s`** — split heavy ETL or loops into child/async flows `[9GTytEaLGa4]`.

---

## 2. Adaptive Card v1.4 vs. v1.5 (Approval Cards)

| Feature | Adaptive Card `v1.4` | Adaptive Card `v1.5` |
| :--- | :--- | :--- |
| **Best Use Case** | One-way operational alerts & digests | **Interactive approvals** & lightweight forms |
| **Client Support** | Universal M365 Desktop/Mobile/Web | Current Teams Desktop/Mobile/Web |
| **Key Additions** | `Action.Execute`, `Input.*` basics | `Table`, `isEnabled`, `tooltip`, RTL text improvements, rich `Action.Submit` / `Action.Execute` |
| **Payload Cap** | `<= 28 KB` | `<= 28 KB` |

### Approval Flow Pattern (Teams + Power Automate)
1. Use [`templates/teams_adaptive_card_approval.json`](../../../templates/teams_adaptive_card_approval.json) (`version: "1.5"`).
2. Send via Power Automate **`Post adaptive card and wait for a response`** (built-in callback) — captures `decision` (`approve` / `reject`), `approval_id`, and optional `reviewer_comment`.
3. Immediately follow up with **Update adaptive card** (replace buttons with final status + actor + UTC timestamp) to prevent duplicate approvals!
4. **Filter Guard (Excel / Dataverse OData):**
   ```text
   Priority eq '<Dynamic_Value_Priority>'
   ```
   Source: `[blfH1F_j7lg]`. Always validate dynamic filter values against an allowlist to avoid OData syntax failures.

---

## 3. Ready Automation Recipes (DocxNotebook Distilled)

### A. Microsoft Forms -> Teams Alert Flow `[NGq5s9AACC0]`
1. `Power Automate > Templates` -> **`Notify the team when a new response is submitted`**.
2. Trigger: `When a new response is submitted` (pick Form, e.g., *Request for Information*).
3. `Apply to each` -> `Get response details` (`Response ID`).
4. Action: `Post card in a chat or channel` using dynamic fields + `"wrap": true`.

### B. n8n Error Workflow -> Instant Alert Channel `[c1sIl4_wCVQ]`
1. Create a workflow named `my error flow` starting with **`Error Trigger`**.
2. Connect an alert node (Teams Workflows HTTP Request, Google Chat Webhook, or Slack) posting dynamic expressions:
   - Workflow name: `{{ $json.execution.workflow.name }}`
   - Execution URL: `{{ $json.execution.url }}`
   - Error message: `{{ $json.error.message }}`
3. In each production workflow: **`Settings > Error Workflow`** -> select `my error flow` -> `Save`.
4. **Date Expression Helper `[4cQWJViybAQ]`:** `{{ $now.plus(7, 'days').toMillis() }}` (useful for SLA/escalation timers).

### C. Google Workspace Studio Email -> Sheets Tracker `[PoFFekCqUCA]`
1. Path: **`Google Workspace Studio > Email boosters > Track new requests`**.
2. Trigger: `When I get an email` -> `Extract` fields (`Budget`, `Deadline`, `Sender`).
3. Action: `Add row` into `Client tracker` Google Sheet; optionally trigger a `cardsV2` alert via [`templates/gchat_webhook_card.gs`](../../../templates/gchat_webhook_card.gs).

### D. Copilot Studio Channel Agent `[UZeBeXz9DbM]`
1. Path: **`Copilot Studio > Home > Agents > + New agent`**.
2. Configure `Role`, `Scope`, and `Tone`.
3. Add grounding files: **`Agent Tab > Knowledge > + Add knowledge`**.
4. **Hard Limits:** Max **`500` files**, **`12 MB` per file**. Verify every file shows status **`Ready`**.
5. Click **`Publish`** -> deploy to approved Teams Channels.

### E. External Bot Pairing Security Pattern (Telegram / Mobile Gateways) `[Ei5nB5fyn7g]`
When wiring external chat bots (e.g., Telegram `@BotFather` or custom webhooks) to internal AI tools:
- Store bot tokens ONLY in secret stores / `.env` (never in code).
- Require an explicit **one-time Pairing Code** approved on the host desktop/admin UI before accepting commands.
- Enforce **read-only** database credentials (e.g., `SELECT`-only) when connecting AI SQL tools `[q1K-udK1bpc]`.

---

## 4. Google Chat `cardsV2` Webhook & Apps Script V8 Rules

Use [`templates/gchat_webhook_card.gs`](../../../templates/gchat_webhook_card.gs) as the production baseline:
- **Secret Storage:** `PropertiesService.getScriptProperties().getProperty('GOOGLE_CHAT_WEBHOOK_URL')`.
- **URL Validation:** Webhook MUST start with `https://chat.googleapis.com/`; card buttons MUST start with `https://`.
- **HTML Escaping:** Always escape `&`, `<`, `>` in dynamic text (`escapeCardText_()`).
- **Threaded Recovery Alerts:** Set `threadKey` (e.g., `'approval-REQ-4092'` or `'inc-1042'`) and append `messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD` so updates stay in one thread.
- **Retry Policy:** Retry ONLY `429` and `5xx` (`2s -> 8s -> 30s` + random `0–500 ms` jitter). Fail fast on `400`/`401`/`403`/`404`.
- **Background Trigger Rule:** Never call `ui.alert` inside time-driven or form-submit Apps Script triggers `[9e8T71bxCnY]`.
- **Rate Limit:** Keep sustained sends `<= ~1 msg/sec` per Space; aggregate bursts into 5-minute digests.

---

## 5. Arabic RTL & Mixed BiDi Safety in Cards
- Wrap Arabic headlines in standalone `TextBlock` elements with `"wrap": true` (Teams) or `textParagraph` (Google Chat).
- Isolate English identifiers, currency amounts, URLs, and UTC timestamps inside `FactSet` (Teams) or `decoratedText` (`topLabel` + `text`, Google Chat).
- Avoid hardcoding left/right directional arrows (`→`) next to Arabic text without testing client rendering.

---

## 6. Troubleshooting Table

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| `410 Gone` from `*.webhook.office.com` | Retired O365 Connector | Recreate as **Power Automate Workflow** webhook |
| Approval button clicked twice | Card not updated after response | Add **Update adaptive card** step showing final decision |
| Flow fails after ~100 seconds | Sync action timeout `[9GTytEaLGa4]` | Split into async/child flows or queue |
| `HTTP 400` from Google Chat webhook | Legacy `cards` v1 or unescaped `<` | Use `cardsV2` + `escapeCardText_()` |
| `HTTP 429` burst throttling | Sending > `1 req/sec` / no backoff | Add jittered `2s -> 8s -> 30s` backoff + digest batching |
| Trigger stalls indefinitely | `ui.alert` in background trigger `[9e8T71bxCnY]` | Separate silent trigger code from manual menu UI |
| `Google Sheets API has not been used` | API disabled in Cloud Console `[KFqx8OmkqVE]` | Enable Sheets API in Google Cloud API Library |
| Hardcoded secret flagged by review | Webhook URL committed in `.gs`/`.json` | Rotate webhook immediately & move to `ScriptProperties` / Key Vault |

---

## 7. Verified Video References
- `[NGq5s9AACC0]` Power Automate + Microsoft Forms -> Teams notification *(DocxNotebook Part 03)*
- `[blfH1F_j7lg]` Power Automate OData filtering (`Priority eq ...`) *(DocxNotebook Part 01/03)*
- `[9GTytEaLGa4]` Automation timeout (>100s) splitting *(DocxNotebook Part 01)*
- `[c1sIl4_wCVQ]` n8n Error Workflow + instant alert *(DocxNotebook Part 03)*
- `[4cQWJViybAQ]` n8n date expressions (`$now.plus`) *(DocxNotebook Part 02/03)*
- `[UZeBeXz9DbM]` Copilot Studio Agent creation & 500-file / 12 MB limits *(DocxNotebook Part 01)*
- `[PoFFekCqUCA]` Master Google Workspace Studio in 17 minutes — *Penolopie* (`7,542`v, EN)
- `[5iCcbsaRebA]` Automate Your Tasks in 5 Minutes: Apps Script + Gemini — *Google Workspace Developers* (`77,061`v, EN)
- `[UlaX8JHrGfQ]` How to Use Google Chat Bots (Easy Guide) — *AI Mastery* (`774`v, EN)
- `[lzs3d54MyTc]` How to Use Google Chat Bots (desktop) [2026 Full Guide] — *Shortcut Academy* (`198`v, EN)
- `[Ei5nB5fyn7g]` BotFather + Pairing Code secure bot integration *(DocxNotebook Part 04)*
- `[KFqx8OmkqVE]`, `[9e8T71bxCnY]` Apps Script troubleshooting *(DocxNotebook Part 03)*
