# AI Meeting Notes, Copilot, Facilitator & Gemini in Google Meet (`v2.0.0` Production)

Operational playbook for **Microsoft Teams Copilot**, **Intelligent Recap**, **Facilitator agent**, **Google Meet Gemini *"Take notes for me"***, live captions/translation, transcript-to-task pipelines, and **local private meeting transcription**.

---

## 1. Platform Comparison: AI Meeting Assistants

| Capability | Microsoft Teams (M365 Copilot / Premium) | Google Meet (Gemini for Workspace) | Local / Air-Gapped Alternative |
| :--- | :--- | :--- | :--- |
| **Live In-Meeting AI Notes** | **Facilitator** (`Turn on facilitator`) `[UKPuoOyPgAQ]`, `[58uR_mLdC6I]` | **Gemini *"Take notes for me"*** -> Google Doc | AnythingLLM Meeting Assistant `[TrM1FzKrz5I]` |
| **Post-Meeting Summary** | **Intelligent Recap** (chapters, tasks, mentions) `[7hcvHQyNal0]` | Summary Doc saved in Drive + Calendar link | Custom summary template (`Past Meetings > Template`) |
| **No-Transcript Copilot Mode** | *Only during the meeting* (ephemeral Q&A) `[bGa308y_D5Y]` | N/A (notes require transcription active) | Live local mic/file ingestion |
| **Transcript -> Tasks** | Copilot -> **New Planner** / Loop tasks `[4cSg2aurGxg]`, `[1wgyaDujC0U]` | Gemini Doc -> **Google Tasks** / Workspace Studio | Markdown/PDF export -> task tracker |
| **Captions & Translation** | Live Captions + translated subtitles (spoken language match) | Live Captions + translated captions | `Parakeet 0.6v3` local ASR + speaker ID `[TrM1FzKrz5I]` |
| **Agent Knowledge Grounding** | Copilot Studio (500 files, 12 MB/file) `[UZeBeXz9DbM]` | NotebookLM / Gemini Gems `[yO01B8OoXfo]` | Local LanceDB RAG (`1000`-char chunks, `20` overlap) `[rK8_EKgoBzg]` |

---

## 2. Exact UI Recipes

### A. Enable Copilot & Facilitator Agent in Microsoft Teams `[UKPuoOyPgAQ]`, `[58uR_mLdC6I]`, `[MRACRVCeGCE]`
1. Open **`Calendar > New meeting > Meeting options > Copilot and other AI`**.
2. Set **`Allow Copilot and Facilitator`** to **`During and after the meeting`** (setting *Only during the meeting* disables post-meeting summaries `[9uEH72FMyJU]`).
3. Inside the live meeting: **`More (...) > Turn on facilitator`**.
4. Confirm **`Record & Transcribe`** is active before substantive agenda items begin `[Z-DygCnP-ck]`.

### B. Activate AI-Powered Meeting Notes in Teams `[Z-DygCnP-ck]`, `[JvGmRVAJyF8]`
1. Open **`Meeting Options > Recording & transcript`**.
2. Enable **`AI-powered meeting notes`**.
3. Start **`Record and transcribe`**.
4. Post-call: open **`Meeting chat > Recap / Notes`** to inspect structured bullets, decisions, and assigned action items.
5. **No-Transcription Mode Note:** When policy prohibits storing transcripts, use Copilot **`Only during the meeting`** for live catch-up Q&A `[bGa308y_D5Y]` — copy decisions manually into **Microsoft Loop** `[DvqBVcNNA_o]` before ending the call because nothing persists afterwards.

### C. Transcript -> Microsoft Planner Action-Item Pipeline `[4cSg2aurGxg]`, `[1wgyaDujC0U]`
1. Open the completed meeting **`Recap`** tab and review Copilot's **Follow-up tasks** list (verify owner, deadline, and exact wording — proofread!).
2. Prompt Copilot: *"Extract all action items as a table with Owner, Deliverable, Due Date, and Priority (High/Medium/Low)."*
3. Push tasks into the project Channel's **New Planner** tab (or Loop Task List `[DvqBVcNNA_o]` which syncs cleanly with Planner/To Do `[Wo23ILR3sSk]`).
4. Cross-check duplicates against existing Planner buckets (`Backlog` / `Doing` / `Blocked` / `Done`).
5. **Tip:** For large multi-department meetings, run a **Power Automate** flow parsing approved recap JSON or Forms intake into Planner tasks `[NGq5s9AACC0]`.

### D. Gemini *"Take notes for me"* & Google Meet Summaries
1. In a scheduled Google Calendar Meet invite (eligible Workspace tier), toggle **`Take notes with Gemini`** (or during the call click the **Gemini pencil icon** -> **`Start taking notes`**).
2. Gemini generates a structured **Google Doc** (Summary, Details, Suggested next steps) saved to the organizer's **Drive (`Meet Recordings`)** and auto-linked in the Calendar event.
3. **ACL Check (Critical!):** Review Drive sharing settings before circulating — Calendar invitees and external guests can receive link access unexpectedly.
4. For downstream automation (e.g., logging action items or client requests into Google Sheets), pair with **Google Workspace Studio** (`Email boosters > Track new requests`) `[PoFFekCqUCA]` or **Apps Script + Gemini** `[5iCcbsaRebA]`.

### E. Live Captions & Multilingual / Arabic Meetings
- **Teams:** `More (...) > Language and speech > Turn on live captions` -> set **Spoken language** accurately (e.g., Arabic vs. English — mismatched spoken language ruins transcripts!).
- **Google Meet:** `CC (Turn on captions)` -> choose spoken language and translated caption language in Settings -> Captions.
- **Bilingual Tip:** Standardize a glossary note in meeting chat (`Project codes`, `acronyms`, `exact names`) so attendees and AI note-takers spell proper nouns consistently.
- **Arabic RTL Recap Formatting:** Export Arabic/bilingual summaries into **Word/Google Docs** with paragraph direction `RTL` (see `word-docs-agent-skills`) or HTML widgets using `<html dir="rtl" lang="ar">` `[1KwFFb_tofY]`.

### F. Private Local Meeting Assistant (AnythingLLM + `Parakeet 0.6v3`) `[TrM1FzKrz5I]`
For confidential/regulated calls that must stay **100% offline**:
1. Open AnythingLLM Desktop -> **`Settings > Meeting Assistant`** (sidebar).
2. Click **`Start a Recording`** or drag-and-drop `MP3`, `MP4`, `WAV`, or `M4A`.
3. Configure **`Settings > Meeting Assistant Preferences`**: select **`Parakeet 0.6v3`** ASR model and enable **`Speaker Identification`**.
4. Apply a tailored prompt under **`Meeting Assistant > Past Meetings > Template`** (e.g., *General Meeting*, *Sales Call*, or custom executive format) — generic templates produce weak summaries on short calls.
5. Search past meetings semantically (e.g., *"when did I talk about LLM studio"*).
6. For offline LLM Q&A over transcripts, connect **Ollama** (`ollama run llama3.2`), drop transcripts into a Workspace, and click **`Save and Embed`** (`chunk size: 1000`, `overlap: 20`) `[UG8uftJXcNs]`, `[rK8_EKgoBzg]`.

---

## 3. Gemini API Concise Summarization Guard (Apps Script Pattern)
When piping meeting transcripts into Gemini programmatically (adapted from DocxNotebook `[LkKS9jdaMYQ]` — always read tokens/keys from `ScriptProperties`/OAuth, never hardcode!):
- Cap output (`generationConfig: { maxOutputTokens: 1000 }` ~250 words for executive Slack/Teams/Chat card digests).
- Instruct strictly: *"Summarize decisions and action items only. Do not invent facts, owners, or dates."*
- Wrap API calls in exponential backoff (`2s -> 8s -> 30s`) on `429`/`5xx`.

---

## 4. Troubleshooting Table

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| Copilot recap missing after call ends | Set to `Only during the meeting` `[9uEH72FMyJU]` | `Meeting options > Copilot > During and after the meeting` |
| Facilitator option missing/grayed | Disabled by tenant policy or missing license | Verify Teams Copilot/Facilitator license & admin meeting policy |
| Transcript garbles Arabic or English | Wrong **Spoken language** selected | Match spoken language in `Language and speech` / Captions settings |
| Local meeting summary is *rudimentary* | Short call or generic summary template `[TrM1FzKrz5I]` | Switch template via `Meeting Assistant > Past Meetings > Template` |
| Action items missing owner/deadline | Verbal discussion never named owner | Read action owners aloud at call close ("Owner X by Date Y") |
| Local LLM hallucinates on tool calls | Over-quantized model (e.g., Q2/weak Q4) `[kxpRhgXVbFk]` | Use `q8_0` or `q4_k_m` `[zs-J9sKxvoM]` with higher-capability base model |
| External guest sees private recap doc | Drive/SharePoint inherited event ACL | Move summary to internal-only folder before sharing |

---

## 5. Quality Verification Checklist
- [ ] Consent given by attendees before recording/transcription starts.
- [ ] `Record & Transcribe` + `During and after the meeting` confirmed `[9uEH72FMyJU]`.
- [ ] Spoken language matches meeting audio (EN vs. AR).
- [ ] AI-generated owners, dates, and numbers **proofread by a human**.
- [ ] Final minutes exported as PDF/Docs or pushed to **New Planner** / **Loop**.
- [ ] Recording & transcript folder ACLs verified (internal vs. external guests).
- [ ] Confidential/regulated meetings routed to local **AnythingLLM + Parakeet `0.6v3`**.

---

## 6. Verified Video References
- `[PMoGOWOBicY]` Facilitator in Teams meetings — *Microsoft Teams* (`129,023`v, EN)
- `[MRACRVCeGCE]` How to Use the NEW Copilot Facilitator in Microsoft Teams Meetings (2026) — *Mike Tholfsen* (`72,428`v, EN)
- `[l0nh1sYtY5A]` How to Use Copilot in Microsoft Teams Meetings | 5 Powerful Features (2026) — *Mike Tholfsen* (`66,158`v, EN)
- `[58uR_mLdC6I]` How to use Facilitator in Teams [Meeting AI Assistant] — *Giuliano De Luca* (`48,947`v, EN)
- `[khP2mbhJf1g]` Turn meetings into action with Facilitator — *Microsoft Teams* (`9,003`v, EN)
- `[9uEH72FMyJU]` How to Automate Meeting Notes in Microsoft Teams with AI! — *Scott Brant* (`206,165`v, EN)
- `[JvGmRVAJyF8]` How to Use Copilot to Automate Meeting Notes in Microsoft Teams! — *Scott Brant* (`170,893`v, EN)
- `[bGa308y_D5Y]` How to Use Teams Copilot During Meetings Without Transcription — *Chris Menard* (`40,512`v, EN)
- `[7hcvHQyNal0]` Copilot in Teams: Meeting Notes, Agents & Recaps (2026) — *M365 Copilot Connection* (`6,790`v, EN)
- `[4cSg2aurGxg]` Microsoft Copilot: Turn Meeting Transcripts into Planner Tasks — *Shane Young* (`9,736`v, EN)
- `[1wgyaDujC0U]` How to Connect Microsoft Copilot with Microsoft Planner — *Tutorials With Alen* (`936`v, EN)
- `[UKPuoOyPgAQ]` 9 NEW Microsoft Teams and Copilot Updates for 2026! — *Scott Brant* (`27,876`v, EN)
- `[DvqBVcNNA_o]` Meeting Notes Made Easy with Loop and Microsoft Teams! — *Scott Brant* (`80,607`v, EN)
- `[PoFFekCqUCA]` Master Google Workspace Studio in 17 minutes — *Penolopie* (`7,542`v, EN)
- DocxNotebook sources cited inline: `[Z-DygCnP-ck]`, `[TrM1FzKrz5I]`, `[UZeBeXz9DbM]`, `[UG8uftJXcNs]`, `[rK8_EKgoBzg]`, `[LkKS9jdaMYQ]`, `[kxpRhgXVbFk]`, `[zs-J9sKxvoM]`, `[1KwFFb_tofY]`.
