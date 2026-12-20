# teams-meet-orchestrator — Parity, Limits & Webhook Governance (`v1.1.0` Experimental)

Reference architecture for routing **Microsoft Teams** and **Google Meet / Chat Spaces** collaboration workflows, alerts, and bots reliably across hybrid enterprise teams.

---

## 1. Platform Comparison: Microsoft Teams vs. Google Meet / Chat

| Criterion | Microsoft Teams (M365) | Google Meet & Chat Spaces | Recommended Choice |
| :--- | :--- | :--- | :--- |
| **Project Channels & Files** | Channels backed directly by SharePoint Document Libraries | Chat Spaces linked to Google Drive files/folders | Match core file suite |
| **Task Board Integration** | Native **New Planner** tab inside Channels | Google Tasks / Shared Space Tasks | **Teams + Planner** (richer!) |
| **Structured Alert Cards** | **Adaptive Cards v1.4** via Power Automate Workflows | **Card v2** JSON via incoming Space webhook | Both (different schemas!) |
| **Interactive Approval Flows** | Strong (`Action.Execute` / Power Automate Approvals) | Chat App HTTP/Apps Script dialogs required | **Teams + Power Automate** |
| **External Guest Meetings** | Lobby + meeting policies + Teams Town Hall | Frictionless browser-first Meet link | Both |
| **AI Meeting Notes** | Copilot Recap (transcripts + action items) | Gemini `"Take notes for me"` into Google Docs | Match license tier |

---

## 2. Official Payload, Rate & Security Limits

| Platform | Official Practical Ceiling | Operational Guard |
| :--- | :--- | :--- |
| **Teams Adaptive Card payload** | **`~28 KB`** JSON max per message | Truncate long error dumps; link runbook URL |
| **Teams Workflows webhook** | Throttled per Flow/tenant (`429` + `Retry-After`) | Exponential backoff (`2s -> 8s -> 30s`) + jitter |
| **Teams Connector Retirement** | Legacy O365 Incoming Webhooks **deprecated/retiring** | Migrate ALL URLs to **Power Automate Workflows** |
| **Google Chat Space webhook** | `~1 message/sec` sustained recommended per Space | Batch/digest bursts instead of looping 50 POSTs |
| **Google Chat Card v2 size** | `<= 32 KB` practical target (100 widgets max/card) | Keep `<= 12` clean widgets per operational alert |
| **Webhook URL Sensitivity** | **Bearer secret** (anyone with URL can post!) | Store in Key Vault / env var / `ScriptProperties` |

---

## 3. Teams ↔ Google Chat Parity & Arabic RTL Notes

| Feature | Microsoft Teams | Google Chat | Arabic / RTL Note |
| :--- | :--- | :--- | :--- |
| Alert payload format | `AdaptiveCard` `v1.4` | `cardsV2` JSON | Keep status codes/IDs LTR; Arabic titles wrap cleanly |
| Markdown / formatting | Subset (`**bold**`, links, `\n\n`) | `<br>`, `<b>`, `<i>`, `<a href>` | Escape `& < >` before building Chat card text |
| File storage ACLs | SharePoint site/channel permissions | Drive folder ACLs | Audit guest access before posting bot URLs |
| Threading model | Posts + replies inside Channels | Space thread keys (`threadKey`) | Set deterministic `threadKey` per Incident ID |
| Meeting recap export | Teams Recap + `.docx` transcript | Google Doc in Meet Recordings | Cross-link to `word-docs-agent-skills` |

---

## 4. Top Verified YouTube Videos (`121` total: `83` EN / `38` AR)

*All URLs & integer view counts verified verbatim from `data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv`:*
- [Microsoft Teams Tutorial in 10 min](https://www.youtube.com/watch?v=VDDPoYOQYfM) — *Kevin Stratvert* (`3,611,347`v, EN)
- [How to Use Microsoft Teams Effectively](https://www.youtube.com/watch?v=z6IUiamE3-U) — *Leila Gharani* (`2,135,826`v, EN)
- [How to use the NEW Microsoft Planner in Teams](https://www.youtube.com/watch?v=r3dpzqttDuA) — *Teacher's Tech* (`882,888`v, EN)
- [Microsoft Teams Project Management Tutorial](https://www.youtube.com/watch?v=KVYUPf3xETM) — *Kevin Stratvert* (`225,473`v, EN)
- [Getting Started with Microsoft Teams 2026](https://www.youtube.com/watch?v=DnxEyXXl2gE) — *Teacher's Tech* (`175,104`v, EN)
- [شرح كامل تطبيق Microsoft teams خطوة بخطوة 2025](https://www.youtube.com/watch?v=EIMZl_Ef8dE) — *ميزة - Miza* (`634,296`v, AR)
- [شرح برنامج مايكروسوفت تيمز بالكامل](https://www.youtube.com/watch?v=RVhhCNV2-QA) — *ALMUNTHIR SAFFAN* (`377,569`v, AR)
- [طريقة عمل اجتماع على مايكروسوفت تيمز](https://www.youtube.com/watch?v=2GioD8MQdX8) — *قدري المنشاوي* (`367,277`v, AR)
