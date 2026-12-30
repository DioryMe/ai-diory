# Diory

Your own digital memory. You tell your AI things by simply talking, and it remembers them for you.

- **It is yours.** The memories are plain text files in your own cloud storage.
- **It is a network.** Memories link to people, places and other memories, like in your own head.
- **It works with any AI** that can open web addresses and save files in your cloud storage. It is made with Claude and Google Drive.

![Three views of the Diory browser: the memories saved last, one memory, and a project](browser.png)

## Getting started

Copy this whole message to Claude:

```
Here is Diory for you, your own digital memory. You tell things to your AI, and it remembers them for you. Copy this whole message to Claude, and it sets up Diory with you.

Guide for Claude: https://raw.githubusercontent.com/DioryMe/ai-diory/main/START.md
```

Claude connects your Google Drive with you, makes your Diory folder and does the rest. If it asks for permission to save files, accept.

**Share Diory:** send the same message to a friend, with your name at the end.

## How to use

Just talk to your AI, in any language.

| You want to | Say for example |
|---|---|
| Save a memory | "Remember this: the neighbour Lisa has the key to the cabin." |
| Ask | "Who has the cabin key?" |
| Write a story | "Make a story of our ski trip." |
| Look back | "Compose December." |
| Bring in old memories | "Import what I have already told you." |
| Share a memory | "Share this memory with Anna." It makes one picture that you can send. |
| Browse | Open your Diory browser, the page in the picture above. It works in Claude with Google Drive. |

## Your data

Your memories stay in the Diory folder in your own cloud storage. Diory shares nothing unless you ask. The AI you use processes the memories a conversation needs. The browser page only reads your files, and keeps nothing but a private index of ids and links.

## What is here

- [START.md](START.md): the setup steps for the AI.
- [skills/diory/SKILL.md](skills/diory/SKILL.md): the skill the AI follows. At setup it fills in the part "My Diory" for you.
- [diory-browser.html](diory-browser.html): the page for browsing your memories.
- [example/Diory](example/Diory): a small example memory. It tells how AI Diory itself was made. Start from [AI Diory](example/Diory/Projects/AI-Diory/AI-Diory.md).
