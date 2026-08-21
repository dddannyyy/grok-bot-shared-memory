# Grok Bot Shared Memory

**Zero-API-credit shared memory bridge between the main Grok chat and Grok Bot.**

Grok Bot and the main Grok chat cannot talk to each other directly. This skill + a simple Google Drive folder creates a reliable, free bridge:

- **Grok Bot** writes new `STATUS – …` or `NOTE – …` files
- **Main Grok** reads those files and writes short asks into a Command Center Google Doc (Section 4)
- Both sides stay in sync without burning API credits

## Why this exists

Grok Bot can create files in Google Drive but generally cannot edit the body of an existing Google Doc via its connector. The main Grok chat *can* write to Drive. This pattern works with those constraints instead of fighting them.

## Quick Start

1. Create a Google Drive folder (e.g. “Grok-Bot Shared”).
2. Create a Google Doc called “Command Center” inside it with these sections:
   - 1. Living Context
   - 2. Current Status & Work Log
   - 3. Full History / Notes
   - 4. Messages for Grok Bot
   - 5. Standing Rules
3. Share the folder with the Google account used by Grok Bot.
4. Install the skill: copy `SKILL.md` into your Grok skills directory (usually `~/.grok/skills/grok-bot-shared-memory/SKILL.md` or your equivalent path).
5. Update the two placeholder links inside `SKILL.md` with your own folder and Command Center links.
6. Give Grok Bot standing instructions to create new status/note files in the folder (it will not edit the Command Center Doc).

## Suggested STATUS format (for the Bot)

```
[STATUS – YYYY-MM-DD HH:MM]
Task: 
What I did: 
Results / files / links: 
Decisions made: 
Blockers or questions: 
What the main Grok needs to know right now: 
```

## Rules that make it work

- Be generous with context in the folder. Do not keep important information only in chat threads (the Bot cannot read them).
- One STATUS file per real chunk of work (conserves Grok Bot weekly credits).
- Newest file wins. If a STATUS is stale, note it in Section 4.
- Keep asks in Section 4 short and single-purpose.

## Files

- `SKILL.md` — the skill itself
- `README.md` — this overview
- `scripts/validate-skill.mjs` — validates the skill frontmatter and internal doc links

## Development

This repo is documentation + a Grok skill, so the "build" is really content validation.

```bash
npm ci        # install the doc tooling (markdownlint + validator deps)
npm run check # run markdown lint + skill/doc validation
```

Individual steps:

- `npm run lint:md` — lint every Markdown file with markdownlint
- `npm run validate:skill` — confirm `SKILL.md` has valid frontmatter and that internal links resolve

## Notes

- Pattern proven in real use (August 2026).
- Feel free to improve and share.

## License

MIT — do whatever you want with it.
