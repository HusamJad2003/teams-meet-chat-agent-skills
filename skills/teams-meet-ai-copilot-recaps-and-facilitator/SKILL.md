---
name: teams-meet-ai-copilot-recaps-and-facilitator
description: Copilot, Intelligent Recap, Facilitator agent, Gemini Meet notes, live captions, and decision-to-archive recaps.
---

# teams-meet-ai-copilot-recaps-and-facilitator *(v2.1.0 — Production)*

Configure AI meeting intelligence and **15-second executive recaps** across **Microsoft Teams (Copilot, Intelligent Recap, Facilitator)**, **Google Meet (Gemini *"Take notes for me"*)**, and **local private transcription**.

## When to Use
- Turning calls into branded, decision-first recaps (Decisions, Owners, Due Dates, Risks) archived to **Planner / Loop / Google Tasks / SharePoint**.
- Configuring live/translated captions, or air-gapped local notes (`Parakeet 0.6v3`).

## Signal-First Recap & Context Rules
- **No Raw-Transcript Dumps:** Post a **<= 250-word** executive digest (`Decisions · Action Items · Open Risks · Archive Link`), never a wall of raw captions.
- **Adapt to Context:** Executive brief (3 bullets + owner table) vs. Daily standup (blockers + Planner links) vs. Client webinar (ACL-reviewed summary + follow-up Q&A).
- **Archive Intentionally:** Push verified action items straight into the target **New Planner** bucket, **Jira**, or **Google Tasks** — never leave decisions buried in chat scroll.

## Hard Engineering & Privacy Guards
- **ALWAYS** set `Allow Copilot and Facilitator` = **`During and after the meeting`** before starting if post-meeting recaps are required.
- **ALWAYS** obtain attendee consent before recording, match spoken language (AR vs. EN), and **human-proofread** AI names, numbers, and dates.
- **ALWAYS** route confidential cloud-restricted calls to local **AnythingLLM + `Parakeet 0.6v3`**.
- **NEVER** rely on post-meeting recaps when set to `Only during the meeting`, or expose recordings via inherited guest ACLs.
- **Verify:** Run a 2-minute test checking captions, speaker ID, recap digest, and Planner/Drive ACLs.

## Reference
- [ai-recaps-facilitator-and-gemini-meet.md](./references/ai-recaps-facilitator-and-gemini-meet.md)
