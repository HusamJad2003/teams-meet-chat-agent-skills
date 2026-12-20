# Teams Channels, Power Automate Workflows & Adaptive Cards v1.4 (`v1.1.0` Experimental)

Production guide for **Microsoft Teams** channel design, migrating off **retired Office 365 Connectors**, authoring **Adaptive Cards v1.4**, and syncing **New Planner** boards. Companion starter: [`templates/teams_adaptive_card_v14.json`](../../../templates/teams_adaptive_card_v14.json).

---

## 1. Office 365 Connectors Retirement → Power Automate Workflows

Microsoft is retiring legacy **Office 365 Incoming Webhook Connectors** (`*.webhook.office.com`). Every new integration MUST use **Teams Workflows**:
1. Right-click target Teams Channel → **`Workflows`**.
2. Choose template **`Post to a channel when a webhook request is received`**.
3. Copy the generated HTTPS Workflow URL into your secret store (Key Vault / env var / `ScriptProperties`) — **NEVER commit to Git!**
4. Inside the Flow's **`For each`** / **`Post card in a chat or channel`** step, pass the `attachments[].content` Adaptive Card JSON (`version: "1.4"`).
5. Always return HTTP `202 Accepted` / handle `429` with `Retry-After` backoff (`2s -> 8s -> 30s`).

---

## 2. Adaptive Card v1.4 Engineering Rules

- **Pin `version: "1.4"`:** Renders cleanly across Teams Windows, macOS, Web, iOS, and Android. Avoid `1.6`+ experimental properties unless verified on every target client.
- **Always set `"wrap": true`** on every `TextBlock` — omitting it clips titles/Arabic headlines horizontally!
- **Use `FactSet` for key/value telemetry** (`System`, `Severity`, `Owner`, `Timestamp`) instead of fragile `ColumnSet` tables that crush on narrow mobile screens.
- **Action Button Safety:** Validate all `Action.OpenUrl` links begin with `https://` — avoid `javascript:` or unescaped user-supplied URLs.
- **Payload Ceiling:** Keep total JSON **`<= 28 KB`** (`summary` truncated cleanly + link to full dashboard/log).
- **Arabic RTL Considerations:** Keep brand/severity badges clear with text labels (never color-only — accessibility!), test mixed Arabic titles + English timestamps/ticket IDs on both Teams Desktop and mobile.

---

## 3. Channel Governance & New Planner Integration

| Channel Pattern | Visibility | Backing Storage | Best Practice |
| :--- | :--- | :--- | :--- |
| `01-Announcements` | Standard (moderated) | Read-only SharePoint docs | Restrict posting to Owners |
| `02-Operations-Alerts` | Standard (muted by default!) | Workflow webhook cards | Route automated alerts here — keep chat channels clean! |
| `03-Project-<Code>` | Standard / Private | SharePoint + **New Planner** tab | Assign owner, due date, bucket (`Backlog`/`Doing`/`Blocked`/`Done`) |
| `99-Executive-Private` | Private / Shared | Isolated SharePoint site | Audit guest & external membership quarterly |

**Planner Limits Reminder:** Standard Planner plans support strong bucket/label tracking; for `>500–3,000` interdependent tasks with critical path/baselines, escalate to `project-planner-agent-skills`.

---

## 4. Troubleshooting Table

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| Legacy webhook returns `410 Gone` / fails | Retired Office 365 Connector | Recreate via **Teams Workflows** template |
| Card appears blank or says `Requested card version not supported` | Schema > `1.4` or malformed JSON | Validate via `json.load` + pin `"version": "1.4"` |
| Long title cut off with `...` | Missing `"wrap": true` | Add `"wrap": true` to every `TextBlock` |
| HTTP `413 Payload Too Large` | Card JSON exceeds `~28 KB` | Truncate detail text and link full report URL |
| HTTP `429 Too Many Requests` | Rapid unthrottled alert loop | Batch alerts into digest + `2s -> 8s -> 30s` backoff |
| Users click `Open Record` -> Access Denied | SharePoint/Drive ACL mismatch | Grant Channel/Viewer group access before posting |

---

## 5. Top Verified YouTube Videos (Teams, Planner & Workflows)
- [Microsoft Teams Tutorial in 10 min](https://www.youtube.com/watch?v=VDDPoYOQYfM) — *Kevin Stratvert* (`3,611,347`v, EN)
- [How to Use Microsoft Teams Effectively](https://www.youtube.com/watch?v=z6IUiamE3-U) — *Leila Gharani* (`2,135,826`v, EN)
- [How to use the NEW Microsoft Planner in Teams](https://www.youtube.com/watch?v=r3dpzqttDuA) — *Teacher's Tech* (`882,888`v, EN)
- [شرح كامل تطبيق Microsoft teams خطوة بخطوة 2025](https://www.youtube.com/watch?v=EIMZl_Ef8dE) — *ميزة - Miza* (`634,296`v, AR)
- [شرح برنامج مايكروسوفت تيمز بالكامل](https://www.youtube.com/watch?v=RVhhCNV2-QA) — *ALMUNTHIR SAFFAN* (`377,569`v, AR)
