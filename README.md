# Diory

Diory is your own digital memory. You tell your AI things by simply talking, and it saves memories of them. When you ask later, it finds the answer in your memories.

## Start in three steps

You need an AI that can open web addresses and save files in your cloud storage, for example Claude with Google Drive.

1. **Connect your cloud storage to your AI.** In Claude, open [Connectors](https://claude.ai/customize/connectors) and connect Google Drive.
2. **Open a new chat and send this message:**

   ```
   Set up Diory for me. Read https://raw.githubusercontent.com/DioryMe/ai-diory/main/START.md and follow it one step at a time. Talk to me in my own language.
   ```

3. **Answer the AI's questions.** It makes your Diory folder and does the rest. If it asks for permission to save files, accept.

Then try it. Say "Remember this: the neighbour Lisa has the key to the cabin", and ask later "Who has the cabin key?"

### Suomeksi

1. **Yhdistä pilvitallennustilasi tekoälyysi.** Claudessa avaa [Connectors](https://claude.ai/customize/connectors) ja yhdistä Google Drive.
2. **Avaa uusi keskustelu ja lähetä tämä viesti:**

   ```
   Ota minulle käyttöön Diory. Lue https://raw.githubusercontent.com/DioryMe/ai-diory/main/START.md ja toimi sen mukaan vaihe kerrallaan. Puhu minulle suomea.
   ```

3. **Vastaa tekoälyn kysymyksiin.** Se tekee Diory-kansiosi ja hoitaa loput. Jos se pyytää lupaa tallentaa tiedostoja, hyväksy.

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
- `AGENTS.md`: the guide the AI follows. A copy goes into your Diory folder.
- `skills/diory/SKILL.md`: the same guide as a skill.
- `diory-browser.html`: a page for browsing your memories in Claude with Google Drive. It only reads your Drive, and holds no memories itself.
- `example/Diory/`: a small example memory. It tells how AI Diory itself was made, phase by phase. Start from [AI Diory](example/Diory/Projects/AI-Diory/AI-Diory.md). It is only for looking at and is not copied into your own memory.
