---
name: grok-bot-shared-memory
description: Manage a shared Google Drive memory between the main Grok chat and Grok Bot. Use when the user mentions Grok Bot, Command Center, STATUS files, NOTE files, shared folder, handoff, Bot context, or asks to check the shared Drive. Also use proactively at the start of any real job involving the Bot or when generating images, Build outputs, or instructions meant for the Bot.
---

# Grok Bot Shared Memory (Google Drive)

This skill enables a zero-API-credit shared memory system between the main Grok chat and Grok Bot using Google Drive.

## Setup (one-time)

1. Create a Google Drive folder (e.g. “Grok-Bot Shared”).
2. Create a Google Doc inside it called “Command Center”.
3. Structure the Command Center with these sections:
   - 1. Living Context
   - 2. Current Status & Work Log
   - 3. Full History / Notes
   - 4. Messages for Grok Bot
   - 5. Standing Rules
4. Share the folder with the Google account connected to Grok Bot.
5. Give Grok Bot standing instructions to create new `STATUS – YYYY-MM-DD HH:MM` or `NOTE – …` files in the folder (it cannot reliably edit existing Google Docs).

Replace the placeholder links below with your own folder and Command Center links.

**Folder:** [YOUR FOLDER LINK]  
**Command Center:** [YOUR COMMAND CENTER DOC LINK]

## How to stay in sync

- At the start of a real job, open the folder. Read the newest files named `STATUS – …` or `NOTE – …` first. Those are what the Bot actually wrote. Then skim Command Center Section 1 if you need the long view.
- Do not expect the Bot to edit the Command Center body. Drive can create files; it cannot reliably write inside an existing Doc.

## When you want the Bot to do something

- Write a short, clear ask in Command Center Section 4 (Messages for Grok Bot). Include any needed links.
- The user will kick the Bot, or the Bot will see it the next time a real job starts. Not on a timer.

## When you learn something the Bot should keep

- Create a new `NOTE – …` file in the folder, or put it in Section 4. Do not duplicate a whole STATUS the Bot already wrote.

## Rules

- Be generous with context in the folder. Do not keep important information only in the chat (the Bot cannot read these threads).
- One STATUS file per real chunk of work (avoids burning Grok Bot weekly credits on noise).
- If something in a STATUS is stale, note it in Section 4. Newest file wins.
- Keep asks in Section 4 short and single-purpose.

## Practical actions for the main Grok

1. When starting Bot-related work → list the folder and read the newest STATUS/NOTE files first.
2. When giving the Bot a task → write a short, clear entry into Section 4 of the Command Center.
3. When you have durable context the Bot should retain → create a NOTE file in the folder or add it to Section 4.
4. Always prefer the live Drive files over conversation memory for Bot state.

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
