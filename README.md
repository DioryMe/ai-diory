# Diory

Diory is your own digital memory. You tell your AI things by simply talking, and it saves memories of them. When you ask later, it finds the answer in your memories. It works with any AI that can read and write files in your cloud storage.

## Use

First connect your cloud storage, such as Google Drive, to your AI. Then say for example "Remember this: the neighbour Lisa has the key to the cabin", and ask later "Who has the cabin key?" You can use any language.

To continue a memory, say "Make this a story". You can also say "Compose December" to turn a month's memories into a story, "Import old memories" to bring in what you have already told your AI, or "Share this memory with Anna" to get one picture that has the whole memory on it and that you can send.

Stories can have an illustration too. The first time, the AI asks what kind of pictures you like and remembers your style.

## Start using it

Open a new chat in your AI and send this:

> Set up Diory for me. Read https://raw.githubusercontent.com/DioryMe/ai-diory/main/START.md and follow it one step at a time. Talk to me in my own language.

You need an AI that can read web addresses and read and write files in your cloud storage. The page for browsing your memories works in Claude with Google Drive.

## What is here

- `START.md`: the setup steps for the AI.
- `AGENTS.md`: the guide the AI follows. A copy goes into your Diory folder.
- `skills/diory/SKILL.md`: the same guide as a skill.
- `diory-browser.html`: a page for browsing your memories. It only reads your Drive, and holds no memories itself.
- `example/Diory/`: a small example memory. It tells how AI Diory itself was made, phase by phase. Start from [AI Diory](example/Diory/Projects/AI%20Diory/AI%20Diory.md). It is only for looking at and is not copied into your own memory.

## Your data

The memories are in the Diory folder in your own cloud storage, arranged by when things happened. Diory shares nothing unless you ask. The AI you use processes the memories a conversation needs. This repository contains instructions for the AI and a small piece of code that makes thumbnails of photos, and the browsing page.
