# Diory

Diory is your own digital memory. You tell your AI things by simply talking, and it saves memories of them. When you ask later, it finds the answer in your memories.

## Getting started

The same message does both. To start, copy all of it to Claude. To share Diory, send it to a friend with your name at the end.

```
Here is Diory for you, your own digital memory. You tell things to your AI, and it remembers them for you. Copy this whole message to Claude, and it sets up Diory with you.

Guide for Claude: https://raw.githubusercontent.com/DioryMe/ai-diory/main/START.md
```

Claude connects your Google Drive with you, makes your Diory folder and does the rest. If it asks for permission to save files, accept. Another AI works too, if it can open web addresses and save files in your cloud storage.

Then try it. Say "Remember this: the neighbour Lisa has the key to the cabin", and ask later "Who has the cabin key?"

## What you can say

- "Remember this: …" saves a memory.
- "Make this a story" continues a memory.
- "Compose December" turns a month's memories into a story.
- "Import old memories" brings in what you have already told your AI.
- "Share this memory with Anna" makes one picture that you can send.

You can use any language.

## Your data

The memories are in the Diory folder in your own cloud storage. Diory shares nothing unless you ask. The AI you use processes the memories a conversation needs.

## What is here

- `START.md`: the setup steps for the AI.
- `skills/diory/SKILL.md`: the skill the AI follows. It is a template: at setup your AI fills in the part "My Diory", and a copy goes into your Diory folder as `AGENTS.md`.
- `diory-browser.html`: a page for browsing your memories in Claude with Google Drive. It only reads your Drive, and keeps nothing but a private index of ids and links.
- `example/Diory/`: a small example memory. It tells how AI Diory itself was made, phase by phase. Start from [AI Diory](example/Diory/Projects/AI-Diory/AI-Diory.md). It is only for looking at and is not copied into your own memory.
