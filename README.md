# Diory

Diory is your own digital memory. You tell your AI things by simply talking, and it saves memories of them. When you ask later, it finds the answer in your memories.

## Start

**[Start Diory in Claude](https://claude.ai/new?q=Set%20up%20Diory%20for%20me.%20Read%20https%3A%2F%2Fraw.githubusercontent.com%2FDioryMe%2Fai-diory%2Fmain%2FSTART.md%20and%20follow%20it%20one%20step%20at%20a%20time.%20Talk%20to%20me%20in%20my%20own%20language.)** and press send. The message is ready. Claude connects your Google Drive with you, makes your Diory folder and does the rest. If it asks for permission to save files, accept.

If the message is empty, or you use another AI that can open web addresses and save files in your cloud storage, send this yourself:

```
Set up Diory for me. Read https://raw.githubusercontent.com/DioryMe/ai-diory/main/START.md and follow it one step at a time. Talk to me in my own language.
```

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
