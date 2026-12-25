# teams-meet-orchestrator — Parity Matrix, Context Adaptation & Signal Craft (`v2.1.0` Production)

Master routing, **15-second decision card craft**, **Context Adaptation Matrix**, and platform-parity reference for **Microsoft Teams** and **Google Meet / Chat Spaces**, enriched with DocxNotebook distilled sources (`939/965` ready in DB = `97.3%`; `804` header-counted playbook sources across 4 parts) and `121` verified YouTube catalog entries (`83` EN / `38` AR).

---

## 0. Context Adaptation Matrix & Anti-Notification-Spam Craft Gate (`v2.1.0`)

| Collaboration Context | 15-Second Action | Severity & Brand Grammar | Channel / ACL Scope | Archive Destination | Anti-Spam Guard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Incident War-Room Alert** | Triage / Escalate immediately | `attention` (`[CRITICAL]`), brand header + SLA + owner | Internal-only muted `#02-Ops-Alerts` (page on-call only on Sev1/2) | Incident ticket + deterministic `threadKey` | Dedupe window (`15m`), 1 thread per Incident ID, digest bursts |
| **Executive Approval Card** | Approve / Reject with rationale | `accent`/`warning` (`[ACTION]`), brand logo + amount/scope + due UTC | Private leadership or approver-only Channel | SharePoint log / Jira / ERP + card update | Replace buttons post-decision so approvals never double-fire |
| **Client Webinar / Town Hall** | Join / Moderate Q&A / Share Deck | Branded invite + `good`/`accent` status banner + 200% demo scaling | External guest lobby + Host Management; zero internal bots | Moderated SharePoint / Drive recording (ACL-checked!) | Pre-event dry run; Window Share only; 1 follow-up recap post |
| **Daily Ops Standup Recap** | Confirm blockers & owners | `good`/`info` compact summary (Decisions, Owners, Due Dates) | Project Standard Channel / Space | **New Planner** / Loop / Google Tasks | 1 concise post/day (`<= 250` words); never dump raw transcript |

### Anti-Notification-Spam Craft Gate (Pre-Publish Check)
- **One Card = One Decision:** If a reader cannot answer *"What must I do in 15 seconds?"*, trim the copy and move logs behind `Action.OpenUrl`.
- **Separate Signal from Audit Log:** Page humans for SLA-breaking or approval events only; write routine info events to silent log channels or digests.
- **Deduplicate & Thread:** Key alerts on deterministic IDs (`threadKey` in Google Chat; update-in-place card in Teams) instead of repeating banners.
- **Severity Always Uses Text + Style:** Never rely on color alone — pair `Container.style` (`attention`/`warning`/`good`/`accent`) with explicit text badges (`[CRITICAL]`, `[WARNING]`, `[RESOLVED]`, `[ACTION]`).
- **Brand & RTL Integrity:** Pull logos from `https://` placeholder/config (`BRAND_LOGO_URL`), keep `wrap: true` on every `TextBlock`, and isolate IDs/codes/UTC times in `FactSet` / `decoratedText`.

---

## 1. Platform Comparison: Microsoft Teams vs. Google Meet / Chat

| Criterion | Microsoft Teams (M365) | Google Meet & Chat Spaces | Recommended Choice |
| :--- | :--- | :--- | :--- |
| **Project Channels & Files** | Channels backed directly by SharePoint Document Libraries (`Co-authoring`) | Chat Spaces linked to Google Drive files/folders | Match core file suite |
| **Task Board Integration** | Native **New Planner** tab + To Do sync `[Wo23ILR3sSk]` | Google Chat built-in Tasks / Sheets `[6Hr-v4KmnMY]` | **Teams + Planner** |
| **Structured Alert Cards** | **Adaptive Cards v1.4 / v1.5** via Power Automate Workflows | **Card v2** (`cardsV2`) JSON via incoming Space webhook | Both (distinct schemas) |
| **Interactive Approval Flows** | Strong (`Action.Submit` / `Action.Execute` + Approvals) | Apps Script / HTTP Chat App dialogs required | **Teams + Workflows** |
| **AI Meeting Notes & Agents** | Copilot Recap + **Facilitator** `[UKPuoOyPgAQ]`, `[58uR_mLdC6I]` | Gemini *"Take notes for me"* + Workspace Studio `[PoFFekCqUCA]` | Match license tier |
| **Custom Internal AI Agents** | **Copilot Studio** (max 500 files, 12 MB/file) `[UZeBeXz9DbM]` | Gemini Gems `[yO01B8OoXfo]` / Apps Script `[5iCcbsaRebA]` | Match governance need |
| **External Guest Events** | Lobby + meeting policies + Teams Town Halls & Webinars | Frictionless browser-first Meet link + Host Management | Both |
| **Local / Offline AI Notes** | Teams transcription (cloud-only) | AnythingLLM Meeting Assistant (`Parakeet 0.6v3`) `[TrM1FzKrz5I]` | Local for regulated data |

---

## 2. Official Payload, Rate, AI & Security Limits

| Platform / Feature | Practical Ceiling / Rule | Operational Guard |
| :--- | :--- | :--- |
| **Teams Adaptive Card payload** | **`~28 KB`** JSON max per message | Truncate long logs; link runbook URL |
| **Teams Connector Retirement** | Legacy O365 Incoming Webhooks **deprecated/retiring** | Route ALL webhooks via **Power Automate Workflows** |
| **Power Automate Action Timeout** | Operations `> 100 s` risk timeout `[9GTytEaLGa4]` | Split into async/child flows or queue |
| **Copilot Studio Knowledge** | **500 files max**, **12 MB per file** `[UZeBeXz9DbM]` | Verify file status is `Ready` before publishing |
| **Google Chat Space webhook** | **`~1 msg/sec`** sustained recommended per Space | Roll high-frequency events into digest cards |
| **Google Chat Card v2 size** | **`<= 32 KB`** target (`100` widgets max/card) | Keep operational cards `<= 12` clean widgets |
| **Gemini Context Window** | Up to **1M tokens** (workspace tier dependent) | Summarize long transcripts before card posting |
| **Gemini Report Generation** | Practical `maxOutputTokens: 1000` (~250 words) `[LkKS9jdaMYQ]` | Enforce concise structured prompts |
| **Webhook URL Sensitivity** | **Bearer secret** (anyone with URL can post!) | Store in Key Vault / env var / `ScriptProperties` |

---

## 3. 6-Skill Routing Matrix

| User Intent | Target Specialist Skill |
| :--- | :--- |
| Standard project channel layout, Planner boards, Loop notes, Adaptive Card v1.4 alerts | `teams-channels-adaptive-cards-and-planner` |
| Google Meet standups, Chat Spaces, `cardsV2` backoff webhooks, built-in Tasks | `google-meet-chat-spaces-and-bots` |
| Copilot in Teams, Intelligent Recap, Facilitator agent, Gemini Meet notes, live captions, transcript -> tasks | `teams-meet-ai-copilot-recaps-and-facilitator` |
| Power Automate Workflows, O365 Connector migration, Adaptive Card v1.5 approvals, n8n error flows, Chat/Apps Script bots | `teams-chat-workflows-webhooks-and-bots` |
| Standard/Private/Shared channels, SharePoint mapping, Town Halls, Webinars, Breakout Rooms, external/guest federation | `teams-meet-governance-channels-and-webinars` |

---

## 4. Teams <-> Google Chat Parity & Arabic RTL Engineering

| Feature | Microsoft Teams | Google Chat | Arabic / RTL Engineering Rule |
| :--- | :--- | :--- | :--- |
| Alert payload format | `AdaptiveCard` `v1.4` / `v1.5` | `cardsV2` JSON | Keep IDs/codes LTR; Arabic titles wrap cleanly |
| Rich text formatting | Markdown subset (`**bold**`, links, `\n\n`) | Strict HTML (`<br>`, `<b>`, `<i>`, `<a href>`) | Always escape `&`, `<`, `>` before rendering Chat HTML |
| HTML dashboards / web apps | Teams Tab / Loop component | Apps Script Web App (`dir="rtl" lang="ar"`) | Set `<html dir="rtl" lang="ar">` `[1KwFFb_tofY]` |
| Spreadsheet companion | Excel (RTL sheet view) | Google Sheets (`Right to left`) `[N2opj8XzYBY]` | Align numeric/date columns cleanly |
| Threading model | Channel Posts + Replies | `thread.threadKey` + `REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD` | Use deterministic `threadKey` per Incident/Approval ID |
| File storage ACLs | SharePoint site/channel groups | Drive folder ACLs | Audit guest access before posting bot links |
| Screen sharing clarity | Window Share + `Include computer sound` `[pisWqwR9Eh8]` | Window Share + PiP `[2pTmVazHxQI]` / split tab `[JtPoQiNa6EI]` | Use `200%` Advanced Scaling for readable demos `[xTJ6w7dHs5w]` |
| Dark mode & readability | `Settings > General > Theme > Dark` + `Comfy` density `[P-UUdQRZKOA]`, `[VAuLbs0isBo]` | Workspace theme + density `[d_N1gKGoZ1k]` | Test contrast for both light and dark clients |

---

## 5. Cross-Repo Ecosystem Handoffs

- **Word / Google Docs:** Transcript `.docx` / Meeting Docs exports -> `word-docs-agent-skills`.
- **Excel / Sheets:** Power Query Exchange imports `[apBglZR9W60]` & alert JSON exports -> `excel-agent-skills`.
- **Outlook / Gmail:** External email escalations & anti-ban scheduling -> `outlook-gmail-agent-skills`.
- **Project / Planner (large):** Complex critical-path schedules (`>500–3,000` tasks) -> `project-planner-agent-skills`.
- **PowerPoint / Slides:** Exporting meeting decks with animations/notes -> `powerpoint-agent-skills`.

---

## 6. Top Verified YouTube Videos (`121` in CSV: `83` EN / `38` AR)

- `[VDDPoYOQYfM]` Microsoft Teams Tutorial in 10 min — *Kevin Stratvert* (`3,611,347`v, EN)
- `[z6IUiamE3-U]` How to Use Microsoft Teams Effectively — *Leila Gharani* (`2,135,826`v, EN)
- `[r3dpzqttDuA]` How to use the NEW Microsoft Planner in Teams — *Teacher's Tech* (`882,888`v, EN)
- `[KVYUPf3xETM]` Microsoft Teams Project Management Tutorial — *Kevin Stratvert* (`225,473`v, EN)
- `[DnxEyXXl2gE]` Getting Started with Microsoft Teams 2026 — *Teacher's Tech* (`175,104`v, EN)
- `[PDMcpthR88U]` How to Use Google Gemini AI (Full Tutorial) — *Kevin Stratvert* (`439,762`v, EN)
- `[VqTjJubt0kE]` How to use Gemini AI with Google Workspace — *Simpletivity* (`255,962`v, EN)
- `[2kcOiWkhk7I]` Get to know Google Chat — *Google Workspace* (`133,545`v, EN)
- `[EIMZl_Ef8dE]` شرح كامل تطبيق Microsoft teams خطوة بخطوة 2025 — *ميزة - Miza* (`634,296`v, AR)
- `[RVhhCNV2-QA]` شرح برنامج مايكروسوفت تيمز بالكامل — *ALMUNTHIR SAFFAN* (`377,569`v, AR)
- `[2GioD8MQdX8]` طريقة عمل اجتماع على مايكروسوفت تيمز — *قدري المنشاوي* (`367,277`v, AR)
- `[YJvmzAx7sBM]` شرح استخدم تطبيق مايكروسوفت تيم للمبتدئين — *Atta Edu Tech* (`230,216`v, AR)
