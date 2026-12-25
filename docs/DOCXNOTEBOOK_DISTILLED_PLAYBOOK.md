# DocxNotebook Distilled Playbook — Microsoft Teams, Google Meet & Chat Spaces (`v2.0.0`)

Canonical English distillation of the 4 DocxNotebook Studio playbook batches for **Microsoft Teams, Google Meet, Google Chat Spaces, AI meeting assistants, workflow automation, and collaboration governance**.

> **Source Accounting (Transparent & Verified):**
> - **DocxNotebook DB Status:** `939 / 965` ready (`97.3%`).
> - **4 Playbook Files (`00_FULL_PLAYBOOK.md`):**
>   - `Part 01` (`265` queued URLs): `254` sources in header
>   - `Part 02` (`265` queued URLs): `261` sources in header
>   - `Part 03` (`265` queued URLs): `249` sources in header
>   - `Part 04` (`49` queued URLs): `40` sources in header
>   - **Sum across part headers:** `804` sources (`844` queued URLs; `196` unique video IDs cited in the unified master playbook)
> - **Repository YouTube Catalog:** `121` verified videos (`83` EN / `38` AR) in [`data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv`](../data/research_catalogs/teams-meet-chat-agent-skills_youtube_catalog.csv).
> - **Curation Note:** Off-topic raw-scrape entries (e.g., Scratch game tutorials, unrelated hardware/exam prep) and sample tutorial passwords were excluded or replaced with secret placeholders during distillation.

---

## 1. Cross-Platform Capability Matrix

| Workflow Domain | Microsoft 365 (Teams) | Google Workspace (Meet & Chat) | Local / Self-Hosted Option | Key Video IDs |
| :--- | :--- | :--- | :--- | :--- |
| **Channels & Spaces** | Teams Channels + SharePoint | Google Chat Spaces + Drive | — | `[VDDPoYOQYfM]`, `[CWxPfeo-ap4]`, `[hceM4FnYv7Y]` |
| **Task Management** | New Planner + To Do + Loop | Chat Built-in Tasks + Sheets | — | `[r3dpzqttDuA]`, `[w1tZgeUxctk]`, `[Wo23ILR3sSk]`, `[6Hr-v4KmnMY]` |
| **AI Meeting Notes & Recap** | Copilot + **Facilitator** + Intelligent Recap | Gemini *"Take notes for me"* | AnythingLLM (`Parakeet 0.6v3`) | `[UKPuoOyPgAQ]`, `[58uR_mLdC6I]`, `[Z-DygCnP-ck]`, `[TrM1FzKrz5I]` |
| **AI Agents & Knowledge** | Copilot Studio (`500` files, `12 MB/file`) | Gemini Gems / Workspace Studio | Ollama + AnythingLLM RAG | `[UZeBeXz9DbM]`, `[yO01B8OoXfo]`, `[PoFFekCqUCA]`, `[UG8uftJXcNs]` |
| **Workflow Automation** | Power Automate Workflows (replacing O365 Connectors) | Apps Script V8 + `cardsV2` webhooks | n8n Error Workflows | `[NGq5s9AACC0]`, `[blfH1F_j7lg]`, `[c1sIl4_wCVQ]`, `[5iCcbsaRebA]` |
| **Co-Authoring & Notes** | Microsoft Loop + SharePoint | Google Docs/Sheets + `@` mentions | — | `[I3w1enD28XY]`, `[DvqBVcNNA_o]`, `[KeDQ7UI_PzI]` |
| **Email -> Channel / Tracker** | Channel `Get email address` | Workspace Studio `Track new requests` | — | `[_Cw9uXfgTLQ]`, `[PoFFekCqUCA]` |
| **External Bot Gateways** | Power Automate / Bot Framework | Chat Apps / Webhooks | Telegram BotFather + Pairing Code | `[Ei5nB5fyn7g]`, `[UlaX8JHrGfQ]` |

---

## 2. Distilled Step-by-Step Recipes

### 2.1 Microsoft Teams Copilot & Facilitator Agent
- **Path:** `Calendar > New meeting > Meeting options > Copilot and other AI` -> set `Allow Copilot and Facilitator` = **`During and after the meeting`** `[UKPuoOyPgAQ]`, `[58uR_mLdC6I]`, `[9uEH72FMyJU]`.
- **During Call:** `More (...) > Turn on facilitator` + start `Record & Transcribe` `[Z-DygCnP-ck]`.
- **Without Transcript:** Use Copilot *Only during the meeting* `[bGa308y_D5Y]` and copy key decisions manually into Loop `[DvqBVcNNA_o]` before hanging up.
- **Transcript -> Planner Tasks:** Review Copilot recap action items, confirm owner/date, and push into the channel's **New Planner** tab `[4cSg2aurGxg]`, `[1wgyaDujC0U]`.

### 2.2 Copilot Studio Agent Creation `[UZeBeXz9DbM]`
- **Path:** `Copilot Studio > Home > Agents > + New agent`.
- Configure `Role`, `Scope`, and `Tone`.
- **Knowledge:** `Agent Tab > Knowledge > + Add knowledge` (**hard limit: `500` files, `12 MB` per file**). Verify status is **`Ready`** before clicking **`Publish`**.

### 2.3 Channel Hygiene & Forms -> Teams Workflows
- **Pin & Name:** Pin active channels; avoid unnamed/generic project spaces `[_Cw9uXfgTLQ]`.
- **Forward Email to Channel:** `Teams > Channel > ... > Get email address` -> forward Outlook emails with attachments into the channel `[_Cw9uXfgTLQ]`.
- **Code Snippets:** Use Teams `Code snippet` formatter for shared code `[guKm__tK0RU]`.
- **Forms -> Teams:** Power Automate template `Notify the team when a new response is submitted` -> `Apply to each` -> `Get response details` -> `Post message in a chat or channel` `[NGq5s9AACC0]`.
- **OData Filter Expression:** `Priority eq '<Dynamic_Value_Priority>'` `[blfH1F_j7lg]`.
- **Timeout Guard:** Split flows exceeding **`100 s`** into child/async steps `[9GTytEaLGa4]`.

### 2.4 Google Meet Presentation & Chat Productivity
- **Picture-in-Picture (PiP):** While presenting -> `3 dots (More options) > Open picture-in-picture` `[2pTmVazHxQI]`.
- **Split-Window Chat Monitor:** Copy Meet URL -> open second tab (**mute mic & camera!**) -> drag side-by-side -> click `Present now > A window` (never Entire Screen!) `[JtPoQiNa6EI]`.
- **Polls:** Use built-in Google Meet Polls for live alignment `[-oTidI9d8ow]`.
- **External Members Governance:** Segregate org-only Spaces from external Spaces `[CAanllhBZ8c]`.
- **Workspace Studio Email Tracker:** `Google Workspace Studio > Email boosters > Track new requests` -> extract `Budget`, `Deadline`, `Email` -> `Add row` in `Client tracker` Sheet `[PoFFekCqUCA]`.
- **Date Expression Helper (n8n):** `{{ $now.plus(7, 'days').toMillis() }}` `[4cQWJViybAQ]`.

### 2.5 n8n Error Workflow Alerting `[c1sIl4_wCVQ]`
- Create `my error flow` with `Error Trigger` -> connect alert node posting:
  - `{{ $json.execution.workflow.name }}`
  - `{{ $json.execution.url }}`
  - `{{ $json.error.message }}`
- Bind production workflows under `Settings > Error Workflow > my error flow`.

### 2.6 Local / Private Meeting Assistant & RAG
- **AnythingLLM Meeting Assistant `[TrM1FzKrz5I]`:** `Settings > Meeting Assistant > Start a Recording` (or upload `MP3`, `MP4`, `WAV`, `M4A`). Enable **`Parakeet 0.6v3`** + `Speaker Identification` under `Meeting Assistant Preferences`. Apply custom templates via `Past Meetings > Template` for short/structured calls.
- **Local RAG (`Ollama + AnythingLLM`) `[UG8uftJXcNs]`, `[rK8_EKgoBzg]`:** `ollama run llama3.2` -> `Settings > LLM Preference > Ollama` -> drag PDFs/transcripts into Workspace -> `Save and Embed` (default chunk size: **`1000` chars**, overlap: **`20` chars**). Prefer **`q8_0`** or **`q4_k_m`** quantization over weak Q2 models for reliable tool calling `[zs-J9sKxvoM]`, `[kxpRhgXVbFk]`.
- **Secure Bot Gateway `[Ei5nB5fyn7g]`:** Create bot via `@BotFather`, store token strictly in secret config (never in Git), require desktop **Pairing Code** confirmation, and restrict SQL connectors to **read-only** `[q1K-udK1bpc]`.

---

## 3. UI Readability, Screen Sharing & Arabic RTL Rules

| Setting / Rule | Exact Path / Implementation | Source |
| :--- | :--- | :--- |
| **Window-Only Sharing** | Share `A window` instead of Entire Screen (prevents notification leaks) | `[JtPoQiNa6EI]` |
| **System Audio for Videos** | `Share > Include computer sound` before playing video demos | `[pisWqwR9Eh8]` |
| **High-DPI Demo Scaling** | `Display settings > Advanced scaling` -> `200%` for readable text | `[xTJ6w7dHs5w]` |
| **Teams Dark Theme & Density** | `Settings > General > Theme > Dark` + `Chat density: Comfy` | `[P-UUdQRZKOA]`, `[VAuLbs0isBo]` |
| **Workspace Density** | `Settings > Quick settings > Density` (`Default` / `Comfortable` / `Compact`) | `[d_N1gKGoZ1k]` |
| **Arabic RTL Web UI / Cards** | `<html dir="rtl" lang="ar">`; isolate LTR IDs/timestamps on separate lines | `[1KwFFb_tofY]` |
| **Arabic RTL Sheets Companion** | Google Sheets: `Sheet direction: Right to left` | `[N2opj8XzYBY]` |
| **Time Zone Verification** | Explicitly set IANA TZ on invites (`Asia/Riyadh`, `Africa/Cairo`, `UTC+3`) | `[fVSDhnGrkss]` |
| **Device Self-Check** | Test mic/camera via `Settings > Devices` before live calls | `[VAuLbs0isBo]` |

---

## 4. Operational Limits & Consolidated Troubleshooting

### Verified Practical Limits
- **Teams Adaptive Card JSON:** `<= 28 KB` (pin `v1.4` for universal alerts, `v1.5` for interactive approvals; always set `"wrap": true`).
- **Google Chat Card v2:** `<= 32 KB` practical target (`100` widgets max; sustained rate `~1 msg/sec` per Space).
- **Power Automate Sync Timeout:** Split operations exceeding `100 s` `[9GTytEaLGa4]`.
- **Copilot Studio Knowledge:** `500` files max, `12 MB` per file `[UZeBeXz9DbM]`.
- **Gemini Context / Output:** Up to `1M` tokens context; recommended `maxOutputTokens: 1000` (~250 words) for digest reports `[LkKS9jdaMYQ]`.
- **Local RAG Chunking:** `1000` chars, `20` overlap `[rK8_EKgoBzg]`.
- **Anonymous Survey Privacy Floor:** eNPS hides results until `>= 3` responses `[9L7nVy7_1-c]`.
- **Power BI Dataflow Refresh (if paired with Teams):** Pro `8x/day`, Premium `48x/day` `[GuU6_cqu8FE]`.

### Master Troubleshooting Table
| Symptom | Root Cause | Verified Fix |
| :--- | :--- | :--- |
| Legacy Teams webhook `410 Gone` | Retired O365 Connector | Recreate via **Power Automate Workflows** |
| Missing Copilot summary | Set to `Only during meeting` `[9uEH72FMyJU]` | Change to **`During and after the meeting`** |
| Audience hears no demo video audio | System audio disabled `[pisWqwR9Eh8]` | Enable **`Include computer sound`** |
| Power Automate timeout | Execution `> 100 s` `[9GTytEaLGa4]` | Split into child/async flows |
| Google Chat `HTTP 400` | Legacy `cards` v1 or unescaped `<` | Use `cardsV2` + HTML escaping |
| `Google Sheets API has not been used` | API disabled in Cloud Console `[KFqx8OmkqVE]` | Enable in Google Cloud API Library |
| Background trigger hangs | `ui.alert` in scheduled trigger `[9e8T71bxCnY]` | Separate silent functions from UI calls |
| Rudimentary local meeting recap | Short call or generic template `[TrM1FzKrz5I]` | Apply custom template in `Past Meetings > Template` |
| Weak local tool-calling | Over-quantized LLM (Q2/weak Q4) `[kxpRhgXVbFk]` | Switch to `q8_0` or `q4_k_m` `[zs-J9sKxvoM]` |
| Token burn in computer-use agents | Repeated screenshot parsing `[PxoMkoNJOe4]` | Prefer accessibility-tree / text-based parsing |

---

## 5. Starter Projects Blueprints
1. **Project Collaboration Hub:** Teams Standard Channel + New Planner + Loop Meeting Notes + Channel Email intake.
2. **Client Request Automation:** Google Workspace Studio (`Track new requests`) + Sheets tracker + `gchat_webhook_card.gs` digest alert.
3. **Executive AI Recap Archive:** Teams Facilitator (`During and after`) / Gemini *"Take notes for me"* -> proofread tasks -> Planner / Google Tasks.
4. **Regulated Offline Meeting Vault:** AnythingLLM (`Parakeet 0.6v3`) + Ollama (`llama3.2` / `q8_0`) + custom summary templates.
5. **Interactive Approval Pipeline:** Power Automate Workflows + `teams_adaptive_card_approval.json` (`v1.5`) + card update on decision.
