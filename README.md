# Diory

Your own digital memory. You tell your AI things by simply talking, and it remembers them for you.

- **It is yours.** The memories are plain text files in your own folder, in the cloud or on your computer.
- **It is a network.** Memories link to people, places and other memories, like in your own head.
- **It works with any AI** that can open web addresses and save files in your folder.

## Getting started

Copy this whole message to your AI:

```
Set up Diory for me, my own digital memory, by this guide. If there is a picture with memories here, save them in it.
https://raw.githubusercontent.com/DioryMe/ai-diory/main/START.md
```

The AI asks you to connect Google Drive, if it isn't connected, and does the rest. In Claude it ends with a link to your own Diory browser. If you want another place, such as a folder on your computer, say so. If it asks for permission to save files, accept.

**Share Diory:** send the same message to a friend, with a picture of your shared memories if you like, and ask them to give both to their AI.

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
| Browse | Open your Diory browser, a private page of your own. Ask, search or tell a memory. Press + to add an event, a person, a place or a thing. It answers with your memories, or with a new story made of them. Look at the same memories as cards, on a full-screen map of your places, in a calendar, as a graph of their links, as a network of your people, or as things, such as hobbies and projects, with what is under them. These three are the same network, and only the named cards differ. The first press on a point makes it a card, the second shows its links, and the third opens it. The path tells where you are, Diory in it leads to the start, and the arrow leads back to what you just saw. Say what is wrong in a memory, and it asks if it needs to and shows the correction. A proposal shows where the diory goes and what it is linked with. You can take a link off, or change the proposal by talking, until you accept it. Choose the color and style of the drawings in Options. For now it works only in Claude with Google Drive. |

## Your data

Your memories stay in your own Diory folder. Diory reads nothing else in your storage. To save a photo or a document, attach it to the chat. Diory shares nothing unless you ask. The AI you use processes the memories a conversation needs. The browser page writes only when you accept what it shows, and keeps nothing but a private index of ids and links, the id of your own diory, the color and style of the drawings and the view you used last.

## What is here

- [START.md](START.md): the setup steps for the AI.
- [skills/diory/SKILL.md](skills/diory/SKILL.md): the skill the AI follows. It is the same for everyone. Your own choices are in `Options.md` in your Diory folder.
- [diory-browser.html](diory-browser.html): the page for browsing your memories.
- [map.json](map.json): an optional ground for the page's map, Finland for now. Made with Natural Earth, public domain. Without it the page draws a rough world map.
- [example/Diory](example/Diory): a small example memory. It tells how AI Diory itself was made. Start from [AI Diory](example/Diory/Projects/AI-Diory/AI-Diory.md). Its [Design](example/Diory/Projects/AI-Diory/Design.md) tells how Diory looks and works.
