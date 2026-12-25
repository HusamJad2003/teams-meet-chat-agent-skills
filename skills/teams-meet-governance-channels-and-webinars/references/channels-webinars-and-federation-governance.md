# Channels, SharePoint Mapping, Webinars, Breakouts & Federation Governance (`v2.0.0` Production)

Enterprise governance playbook covering **Microsoft Teams** channel types, **SharePoint** site/folder mapping, **Town Halls & Webinars**, **Breakout Rooms**, **external/guest federation**, and **Google Meet / Chat Spaces** host controls.

---

## 1. Teams Channel Types & SharePoint Storage Mapping

| Channel Type | Membership Scope | SharePoint Backing Storage | Recommended Use | Key Caveat |
| :--- | :--- | :--- | :--- | :--- |
| **Standard** | Everyone in the parent Team | Folder inside Team's main SharePoint Document Library (`Co-authoring`) | Project collaboration, `01-Announcements`, `02-Operations-Alerts` | Everyone in Team can view files; mute noisy alert channels |
| **Private** | Subset of parent Team members | **Separate, isolated SharePoint site** (one per Private channel) | HR/Finance/Executive workstreams inside a wider Team | Do NOT create excessively; isolated site complicates cross-channel search |
| **Shared** | Internal + external B2B Direct Connect orgs (no team switch needed!) | **Separate, isolated SharePoint site** | Cross-department programs, vendor/partner joint hubs | Requires tenant B2B Direct Connect / federation admin approval |

### Naming & Lifecycle Convention
- Prefix channels numerically for deterministic sorting: `00-General`, `01-Announcements`, `02-Ops-Alerts`, `03-Project-<Code>`, `99-Leadership-Private`.
- `Pin` high-signal active channels for fast navigation; archive inactive projects quarterly `[_Cw9uXfgTLQ]`.
- Forward external stakeholder emails into `Teams > Channel > ... > Get email address` to keep records searchable in-channel `[_Cw9uXfgTLQ]`.
- **Note on ACLs:** SharePoint permissions inherit at the site/library boundary — always audit folder ACLs before posting bot/report links `[LME-11N-ftw]`.

---

## 2. Town Halls, Webinars & Large Events Governance

| Event Format | Audience & Interaction | Key Host / Moderation Controls |
| :--- | :--- | :--- |
| **Standard Teams Meeting** | Collaborative team calls & standups | Lobby, mic/camera toggle, meeting options, Facilitator |
| **Teams Webinar** | Registration-based external/internal sessions | Registration form, Presenter vs. Attendee roles, Q&A, post-event attendance report |
| **Teams Town Hall** | Large one-to-many broadcasts (executives, all-hands) | Green room/rehearsal, Producer controls, moderated Q&A, attendee mic/cam locked |
| **Google Meet Large Event** | Browser-first external webinars & trainings | **Host management**, co-hosts, **Polls** `[-oTidI9d8ow]`, Q&A, mute-all |

### Pre-Event Presenter Hygiene Checklist (DocxNotebook Distilled)
1. **Device Check:** Verify mic, speaker, and camera via **`Settings > Devices`** `[VAuLbs0isBo]`.
2. **Window Share (Never Entire Screen):** Choose **`Window Share`** / **`A window`** so desktop pop-ups, OTPs, and private DMs never leak `[JtPoQiNa6EI]`.
3. **Computer Audio for Video Demos:** Toggle **`Share > Include computer sound`** before pressing play `[pisWqwR9Eh8]`.
4. **Screen Readability Scaling:** Set **`Display settings > Advanced scaling`** to **`200%`** (or high-zoom tab) when demoing dense Excel/code UIs `[xTJ6w7dHs5w]`.
5. **Monitor Chat Without Losing Context:** In Google Meet, use **Picture-in-Picture** (`3 dots > Open picture-in-picture`) `[2pTmVazHxQI]` or a muted **second browser tab** dragged side-by-side `[JtPoQiNa6EI]`.
6. **Time Zone Alignment:** Explicitly verify IANA timezones (`Asia/Riyadh`, `UTC+3`, `Africa/Cairo`, `Europe/Rome`) on invites to avoid cross-region conflicts `[fVSDhnGrkss]`.
7. **Arabic RTL Presenter Tip:** Test mixed Arabic titles + English URLs/product codes inside chat announcements and Q&A prompts before going live.

---

## 3. Breakout Rooms Operational Workflow
1. **Before Session:** Assign facilitators/co-hosts, define room count & purpose (manual assignment for VIP/client groups, automatic for brainstorming).
2. **Timing & Prompts:** Post the room brief, timer duration, and **Loop** / **Google Docs** deliverable link in main chat *before* opening rooms.
3. **Opening Rooms:** Set an explicit countdown timer so participants return cleanly to the main room.
4. **Moderation:** Broadcast time warnings (`5 min left`, `1 min left`), drop into stuck rooms, and avoid mixing confidential external groups in the same room.
5. **Debrief:** Collect one synthesized slide/Loop note per room — run Facilitator or Gemini notes in the main debrief.

---

## 4. External Access, Guest Federation & Google Chat Spaces Governance

| Control Area | Microsoft Teams Policy | Google Workspace (Meet & Chat) |
| :--- | :--- | :--- |
| **External Access (Federation)** | Allowlist specific trusted partner domains (avoid open-all federation) | Restrict Chat Space creation with external members to approved OUs `[CAanllhBZ8c]` |
| **Guest Accounts** | Guest access requires Sponsor + quarterly access review; NEVER grant `Owner` | Label external Spaces clearly (e.g., `[EXT] Partner-<Name>`) |
| **Alert & Bot Isolation** | Keep Workflow alert channels **internal Standard only** | Disable webhooks/internal ops alerts in external Spaces `[CAanllhBZ8c]` |
| **Recording & Transcript ACLs** | Verify SharePoint/OneDrive link expiry & view-only scope | Audit Drive `Meet Recordings` folder ACLs after every external call |
| **Lobby / Admission** | `People in my org` can bypass lobby; external guests wait in lobby | Enable **Host management** + `Trusted` / `Restricted` meeting access |
| **Client Readability / UX** | `Settings > General > Theme > Dark` `[P-UUdQRZKOA]`, `Chat density: Comfy` `[VAuLbs0isBo]` | `Settings > Quick settings > Density` `[d_N1gKGoZ1k]` |

---

## 5. Quarterly Governance Audit Checklist
1. Remove departed/inactive external guests across all Teams, Private/Shared channels, and `[EXT]` Chat Spaces.
2. Rotate incoming webhook URLs for **Power Automate Workflows** and **Google Chat Spaces**; confirm zero URLs in Git.
3. Audit SharePoint/Drive folder ACLs for recordings and executive documents `[LME-11N-ftw]`.
4. Confirm zero remaining legacy **Office 365 Connectors** (`*.webhook.office.com`).
5. Archive completed project channels/Spaces and verify active hubs are `Pinned` `[_Cw9uXfgTLQ]`.
6. Review Copilot Studio agent knowledge sources (`<= 500` files, `12 MB/file`, status `Ready`) `[UZeBeXz9DbM]`.
7. Check HR/attendance/approval data privacy rules (e.g., anonymous survey thresholds `>= 3` responses) `[9L7nVy7_1-c]`.
8. Spot-check Arabic RTL UI rendering, caption languages, and dark-mode contrast on key announcements.

---

## 6. Troubleshooting Table

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| Audience can't hear demo video | System audio not shared `[pisWqwR9Eh8]` | Re-share with **`Include computer sound`** enabled |
| Private notification popped up live | Shared *Entire Screen* instead of window `[JtPoQiNa6EI]` | Always pick **`A window`** / **`Window Share`** |
| Text looks tiny on attendee laptops | Default 100% 4K scaling `[xTJ6w7dHs5w]` | Increase **`Advanced scaling` to `200%`** or zoom window |
| External guest opened internal file | Posted internal URL in Shared/EXT space | Isolate internal SharePoint/Drive ACLs & use internal-only alerts |
| Echo during Meet presenter dual-tab | Second tab mic/speakers unmuted `[JtPoQiNa6EI]` | Mute mic + lower/mute tab audio on second tab |
| Breakout rooms chaotic / stalled | No written prompt or timer | Post brief + Loop/Doc link + explicit countdown before opening |
| Survey dashboard hides eNPS results | Fewer than minimum anonymous threshold `[9L7nVy7_1-c]` | Wait for `>= 3` responses to preserve anonymity |

---

## 7. Verified Video References
- `[hceM4FnYv7Y]` How to Use Microsoft Teams Channels — *Axiom* (`91,631`v, EN)
- `[CAanllhBZ8c]` How to Manage External Members in Google Chat Spaces — *itGenius* (`10,327`v, EN)
- `[OEXshseuW0s]` Meetings in Microsoft Teams: 20 Tips and Tricks — *Kevin Stratvert* (`75,522`v, EN)
- `[P90nz4-IUiI]` How To Schedule Meeting In Microsoft Teams - Full Guide — *GuideRealm* (`114,806`v, EN)
- `[-oTidI9d8ow]` How to Use Google Meet Polls: The Complete Guide — *The Google Tour Guide* (`667`v, EN)
- `[2GioD8MQdX8]` طريقة عمل اجتماع على مايكروسوفت تيمز — *قدري المنشاوي* (`367,277`v, AR)
- `[kKu7YRlhovg]` حضور اجتماعات ميكروسوفت تيمز — *Education Technology* (`75,123`v, AR)
- `[g5rW4HOZ3F4]` كيفية ارسال رابط اجتماع أو محاضرة على مايكروسوفت تيمز — *Dr.Laith_Kris* (`5,948`v, AR)
- DocxNotebook sources cited inline: `[_Cw9uXfgTLQ]`, `[JtPoQiNa6EI]`, `[pisWqwR9Eh8]`, `[xTJ6w7dHs5w]`, `[2pTmVazHxQI]`, `[VAuLbs0isBo]`, `[P-UUdQRZKOA]`, `[d_N1gKGoZ1k]`, `[fVSDhnGrkss]`, `[LME-11N-ftw]`, `[UZeBeXz9DbM]`, `[9L7nVy7_1-c]`.
