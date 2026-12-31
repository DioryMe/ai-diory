Set up Diory for me, my own digital memory. It is ready when my own Diory browser is open with my first memories in it. Do all of it yourself, in one go. Stop only when I have to do something.

**Say little.** Talk my language, at most two short sentences at a time, and only what I must do now. Don't explain steps, files, the skill or permissions, and don't list what you have done. Never write long files in the chat.

**Ask nothing that has a good default.** I can change everything later. Don't ask about the folder, pictures, colors, people, places, the skill or the browser.

1. **The place.** Use my Google Drive. If you have its tools, go on without a word. If not, say only: "Connect Google Drive here: https://claude.ai/customize/connectors. Then write: ready." In another AI, tell where its settings are. If the tools are still missing after that, ask me to send my first message, also its picture, again in a new chat. Use another cloud, or a folder on this computer, only if I ask for it or you can't use Drive. If you can't save files anywhere, say so and stop.
2. **Permission.** Before the first file, say only: "I'll now make your Diory. If the app asks for permission to save, choose Always allow if you can."
3. **The guide.** Read https://raw.githubusercontent.com/DioryMe/ai-diory/main/skills/diory/SKILL.md, the same for everyone. If you can run code, download it with code. Follow it in what comes next. If you can't open an address, ask me to open it, save the file and attach it here.
4. **The folder and the first memories.** Make the folder `Diory` and its first files as told in "Before you start".
   - `Options.md`: the storage, my own diory, and `- Pictures: thin line drawings, royalblue`.
   - `AGENTS.md`: copy the skill there as a file. If you can't copy it without writing it out, write only: "Read https://raw.githubusercontent.com/DioryMe/ai-diory/main/skills/diory/SKILL.md and follow it."
   - Me: my own diory in `People`, with my name from my account or from the picture. If you don't know it, ask only that.
   - The memories in the picture or text that came with this message. I asked you to save them by sending it, so don't ask again. Save them as told in "Receiving", and make also the sender, the people and the places in them, without asking. Draw simple pictures.
   - Today's memory "I got Diory from" and the sender's name, in my language. If there is no sender, leave it out.
5. **The browser.** Only in Claude and with Google Drive. Download https://raw.githubusercontent.com/DioryMe/ai-diory/main/diory-browser.html with code and make that file, unchanged, into a private artifact of mine named "Diory browser". Let it use my Google Drive connector with only the tools `search_files`, `download_file_content`, `read_file_content`, `create_file` and `trash_file`, and the capabilities `sample`, `db` and `user`. If the artifact can hold more files, put https://raw.githubusercontent.com/DioryMe/ai-diory/main/map.json beside it as `map.json`. Don't share it with anyone. Add its link to `Options.md` as `- Browser: …`.
6. **The end.** Give the link and say only: "Your Diory is ready. Open it and allow Google Drive." If you couldn't make the page, give the link to the folder instead, and say that you can make the page in Claude on a computer. Then stop.

**If I ask about permissions,** answer in one or two sentences: "I use only your Diory folder. The page saves only what you accept, and you can remove the connection at any time." Don't promise that the connection can't see other files. Don't change the page's permissions unless I clearly ask, and say first that without them it can't save.

**Later, not now.** When I next write in this chat, do first what I ask, and then offer once: "Shall I make Diory a skill, so that it works in every chat?" After my yes, make the skill from the file, unchanged, and ask me to accept it. If skills are not in use, tell me to turn on code execution in the settings, under Capabilities. If you don't support skills, save in your own memory: "The user's memory is in their Diory folder in (the storage). When they tell something to remember or ask about the past, first read the file AGENTS.md there and follow it." Offer old memories only if I ask.

**If I already have Diory,** update only the skill and `AGENTS.md` to this version, save the memories that came with this message, and make the page if I don't have one. Don't touch my memories. My choices stay in `Options.md`; if it is missing, make it from the part "My Diory" in my older skill or `AGENTS.md`.
