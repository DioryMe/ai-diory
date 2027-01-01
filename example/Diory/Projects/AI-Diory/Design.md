---
id: "projects-ai-diory-design"
text: "3. Design"
image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 99 99"><path d="M18 82L24 62L70 16L84 30L38 76ZM60 26L74 40" fill="none" stroke="royalblue" stroke-width="3"/></svg>'
links:
  - id: "2026-12-29-card"
  - id: "2026-12-29-sharing"
  - id: "2026-12-29-browser"
  - id: "2026-12-30-contents-and-path"
  - id: "2026-12-30-always-a-picture"
  - id: "2026-12-31-talking-with-diory"
  - id: "2026-12-31-views"
  - id: "2026-12-31-numbers"
  - id: "2026-12-31-own-sign"
  - id: "2027-01-01-own-diory-is-the-root"
  - id: "2027-01-01-months-and-years"
  - id: "2027-01-01-one-path"
  - id: "2027-01-01-one-network"
  - id: "2027-01-01-pressing"
  - id: "2027-01-01-light-controls"
created: "2026-12-30T10:42:43+02:00"
modified: "2027-01-02T00:02:31+02:00"
---

How Diory looks and works: the card, the browser page and the conversation. This tells what is in use on 1 January 2027 (browser version 67, skill 0.67). What is still being made is under Coming next.

## Principles

1. **Conversation is the main thing.** The views support it, and its field is always at the bottom.
2. **Everything is a diory, and a diory is a card with links.** A memory, a story, a person, a place, a thing and a day look and work the same.
3. **The memory is one graph, the diograph.** A view is a lens to it. It never adds a diory or a link that isn't there.
4. **Every diory has one place,** and so one path from the root. All other links are ordinary links.
5. **The same press does the same thing everywhere,** and every step can be taken back.
6. **Nothing is saved before the person accepts it.**
7. **The memories are in front.** Controls are light, and there is a message only when something fails or is needed from the person.

## The card

From top to bottom:

1. The picture: a photo or a map over the whole width, a simple drawing smaller. Every diory has one.
2. The name or the memory itself in bold, and under it the date, which leads to its day.
3. The marks: how many memories and stories it has.
4. The text.
5. The links, only as names.
6. Files and web pages, as one small quiet line.

A shared diory is the same card as one picture, with the sender's name and small picture.

**The two marks**

| Mark | Name | Counts |
| --- | --- | --- |
| A card with a mountain, three waves, a sun and a line of text | Memories | The diory's own links |
| A book | Stories | The diories that link to it, without the ones it is under |

**The rule of the numbers:** if a press opens the diory, its card shows the diory's own numbers. If a press leads a level down, such as a year in the calendar or a place on the map, it shows all that is under it, each diory once. A zero is left out. Lines have no numbers.

## The lenses

| Lens | Shows | Starts from |
| --- | --- | --- |
| Cards | A list of cards | The diories saved last |
| Map | Diories in their places | All places, full screen |
| Calendar | Years, a year, months and days | Diory in the path leads to the years that have something |
| Graph | The whole network | Names on the most linked: 10 on a phone, 20 on a wide screen |
| People | The same network | Names on the people and on People itself |
| Things | The same network | Names on Diory and the things it links to |

**Graph, People and Things are one network.** The points, places and lines are the same, and only the named cards differ.

- **When nothing is chosen,** the whole network is seen. Links have different lengths, so it looks like a cloud of stars. It is the same every time it is opened.
- **When a diory is chosen,** it is in the middle, and its links are spread evenly around it. The rest stays faint behind them.
- **Links that have no room for a card** are larger points. A press on one turns the points into cards, and as many cards into points as the room needs.
- **People who share the same diories** are small round pictures in People. Things are shown the same way in Things.

## Pressing and going back

| Press | What happens in the network |
| --- | --- |
| First, on a point | It becomes a card in its own place |
| Second | It is chosen and goes to the middle |
| Third | It opens |

- **An opened diory** is in a window over the view. On a phone it rises from below. Closing it (the cross, the background or Esc) leads back to exactly the same view. In the Cards lens it is a page of its own.
- **In an opened diory** the card comes first, then its Memories and Stories as lists. A long text shows its first lines and Show more.
- **The path** tells the one place of the diory, such as Diory › 2026 › December › 18. It doesn't depend on how the person came there. Diory in the path leads to the start of the same lens.
- **The arrow ←** is before the path and leads to what was looked at just before, in the same lens and place. The phone's own back does the same. Scrolling and zooming are not steps.

## Conversation and proposals

- **One field** for asking, searching and telling. When it is pressed, the conversation opens above it, and it closes when something else is pressed.
- **An answer** is a few words and the diories themselves, in the lens that is in use.
- **A proposal** is a card: a new memory, a story, a correction, or a story put under another diory. What changes is marked. The person accepts it, turns it down, or changes it by talking.
- **The + button** adds an event, a person, a place or a thing.
- **Suggestions,** at most two, show while the person writes and suit what is open, such as "Make a story of these".
- **New diories** are fetched quietly. The only sign is a faint dot by the path.

## Look

The same page has a day and a night form. It follows the device.

| Part | Day | Night |
| --- | --- | --- |
| Ground | `#8fbc8f` | `#12241a` |
| Card | `#ffffff` | `#1d2f25` |
| Text | `#1b2a24` | `#eef4ef` |
| Quiet text | `#52635b` | `#a9bab0` |
| Text on the ground | `#10251a` | `#dcebe0` |
| Accent: today, hover, news | `#c43400` | `#ff8a5c` |
| What is new in a proposal | `#c3ecc6` | `#2f6243` |

**Lines of the network have three levels.** They are all solid, and both kinds of links of the chosen diory are equally thick.

| Line | Width | Strength, day and night |
| --- | --- | --- |
| The chosen diory's own links | 2.4 px | 80 % and 80 % |
| Links that only come in to it | 2.4 px | 21 % and 19 % |
| The rest of the network | 1 px | 20 % and 22 %, and fainter behind a chosen one |

- **The ground of the network** is one color with soft lighter and darker parts, like the night sky. It is lightest where the diories are the densest. It has no stars, because the diories are the stars.
- **Type:** Inter, 400 and 600. Body 16 px, a diory's text 15 px, its name 26 px, the path 14 px, the file line 13 px.
- **Cards** have round corners (14 px) and no borders. Cards on a full-screen view have a soft shadow.
- **Controls** are only thin signs and words, without boxes. The lens in use is stronger and has a dot under it. They are at least 36 px high, most of them 44 px.
- **Drawings** are 1 to 5 thin lines in one color. The person chooses the color and the style in Options.
- **Movement** is slow and soft, and it is off if the device asks for less movement.

## Phone and wide screen

| | Phone | Wide screen, from 760 px |
| --- | --- | --- |
| Path and lenses | At the bottom, above the field | In one row at the top: path, lenses, Options, full screen |
| Opened diory | Fills almost the whole screen | A window at most 640 px wide |
| Zoom | Pinching | Wheel and keys, and − and + on a large screen |

The views continue under the controls without an empty gap, and the last line can always be scrolled into sight. The button for the full screen shows only where the browser allows it.

## Considered and left out

| Left out | In use instead |
| --- | --- |
| Numbers on the lines | No numbers on lines. Shared diories are seen as points between the two |
| Dashed lines for the links that come in | A solid, fainter gray |
| Three different networks for Graph, People and Things | One network, so a chosen diory looks the same in all three |
| Arranging the network again around the chosen diory | The network stays in place and the view moves |
| Names wherever there is empty room at the start | Names only on the most linked, and empty room may stay empty |
| A "more" button for hidden links | The links are points that are pressed to get cards |
| Cards for all related people | Small round pictures. The cards hid what the person themselves is linked with |
| A Things diory made up by the page | Things starts from Diory, because a view shows only what exists |
| All, Start and Update buttons | Diory in the path leads to the start, and new diories come by themselves |
| A path with boxes and pictures | Only light words |
| A path by the shortest route | One place and one path. A memory stays under its day |
| Arrows, or numbers at the edges of a card, as the marks | A book and Diory's own sign, so there is no direction to remember |
| Small stars in the background | Only soft changes of tone, because the diories are the stars |
| A card for the person themselves among People | The person is the root, Diory itself |
| Links from a month to its days | The date tells the place. A month links only to its stories and most important memories |

## Coming next

Decided, but not in use yet:

- **A better conversation:** a stronger model (Claude Opus 5.6) and a new guide. It talks, asks and shapes a story together with the person before it proposes one.
- **Every proposal shows its place and links:** the path, what it links to and what links to it. The person can change them before saving.
- **A story goes under the person, thing or place it tells about,** and only other long stories under a month or a year.

Ideas to do:

- **Redo the Latest list.**
- **Lifeline:** the timeline and the map combined.
