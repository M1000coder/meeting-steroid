# Meeting Steroid 💉🤝

**Meeting notes that become decisions, owners and deadlines.**

> Proof: `Decision:`, `Action:`, `@Name` and date parsing into an actions board with overdue and no-owner warnings, plus Markdown export.
> **Try it: open `index.html`, paste last meeting's notes, check the action list.**

![Meeting Steroid](assets/hero.svg)

**Problem:** Meetings end with messy notes, decisions nobody recorded, and actions with no owner and no date — so nothing happens until the next meeting.
**Result:** Paste rough notes into one free HTML file and get decisions, actions with owners and deadlines, overdue flags, a per-item agenda timer, and clean Markdown to send the team. Nothing leaves your device.
**Try it:** Download this repo (green **Code** → **Download ZIP**), unzip, open `index.html` in any browser — phone or computer. No install, no account, no build step.

> "Steroid" is a metaphor for performance. This is a local tool, not a drug, and it unlocks no paid plan.

## Start in 30 seconds

1. Open `index.html`.
2. Hit **⚡ Extract decisions & actions** on the demo notes, then paste your own.
3. Export your data from the **Data** tab as a backup.

Works offline after first load. Mobile-first, thumb-friendly, dark UI.

## Features

- **Notes → structure** — `Decision:`, `Action:`, `@Name`, `by Friday`, `tomorrow`, `in 3 days`, ISO dates parsed automatically
- **Actions board** — check off, overdue badges, no-owner / no-date warnings, open count per owner, manual add
- **Timed agenda** — minutes per item, total, countdown with progress bar and vibration
- **Markdown export** — download `.md`, copy, or open pre-filled email
- **Multiple meetings** — saved locally, switch anytime
- **Data** — localStorage persistence, JSON import/export, erase-all

## Honest limits

Parsing is heuristic (English keywords/dates): always eyeball owners and deadlines before sending. No calendar integration, no real-time collaboration, no transcription — paste notes from wherever you take them. Export JSON regularly; browser storage can be cleared.

## Tests

```bash
node tests/test.mjs
```

Pure logic (note parsing, deadlines, owners, Markdown export) is extracted from `index.html` and asserted — no dependencies.

## Licence

MIT — see [LICENSE](LICENSE). Use it, remix it, ship it. Keep it free.
