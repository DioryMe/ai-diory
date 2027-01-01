---
id: "projects-ai-diory-architecture"
text: "4. Architecture"
image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 99 99"><path d="M36 14H64V34H36ZM10 64H38V84H10ZM62 64H90V84H62ZM50 34V50M24 64V50H76V64" fill="none" stroke="royalblue" stroke-width="3"/></svg>'
links:
  - id: "2026-12-25-memories-as-diories"
  - id: "2026-12-25-cloud-folder"
  - id: "2026-12-26-one-graph"
  - id: "2026-12-27-clear-names"
  - id: "2026-12-30-one-skill"
  - id: "2026-12-30-always-a-picture"
  - id: "2026-12-31-only-the-diory-folder"
  - id: "2027-01-01-own-diory-is-the-root"
  - id: "2027-01-01-months-and-years"
  - id: "2027-01-01-one-path"
  - id: "2027-01-01-files-with-their-thing"
created: "2026-12-30T10:42:43+02:00"
modified: "2027-01-02T00:02:31+02:00"
---

**What is done:** Decide where the memory is, what form it has and how the AI uses it.

**Result:** A description of the structure and the choices.

**Can we go on?** Does the memory stay the person's own even if the AI changes?

**On 1 January 2027:** Decided for the prototype. The memory is one graph, stored for now as text files in a cloud folder.

- **The root** is the person's own diory, `Diory.md`. What lasts about the person is in its text, and they are not among the people.
- **One place, one path.** Every diory is whole in one place, and its path starts from the root. All other links are ordinary links.
- **A day** holds its memories. A month links to its most important memories and not to its days, and a year to its months and most important events.
- **A file** is a diory under the thing it is about. The original stays where it is, and the diory has a link to it.
- **The skill** (version 0.67) tells the AI how to save and find. It is the same for everyone.
- **Your own choices** are in the file `Options.md` in the Diory folder.
- **The browser** is a private page that reads and writes the same files.
- **The limit:** the skill and the browser read nothing in the storage outside the Diory folder.
