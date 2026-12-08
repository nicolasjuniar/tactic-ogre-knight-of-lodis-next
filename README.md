# The Ashen Codex

An independent, open-source wiki for **Tactics Ogre: The Knight of Lodis** (Game Boy Advance, 2002).

It consolidates reference data from two fan-made sources into one searchable, modern interface with two themes (Obsidian and Parchment). All entries are written in English.

> Unofficial fan project. Not affiliated with, endorsed by, or sponsored by Nintendo, Quest, Atlus or Square Enix.

## Why this exists

The two best English references for this game are a long-running fan site and a set of community guides on GameFAQs. Neither contains everything, and both are built with dated layouts. This project:

- merges the data so the sources complement each other,
- rewrites every entry as original summary text (no copied guide prose),
- labels which source supplied each page,
- ships as a small, dependency-light Next.js app you can host anywhere.

## Sources

### 1. [tacticsogre.com](https://www.tacticsogre.com/)

Maintained by Landon, with contributions from many fans. Used as the primary reference for:

- class requirements, stat growth, abilities and ratings
- item, equipment and spell catalogues
- emblem requirements and effects
- quest tables, fees and turn-based reward tiers
- secrets, endings, item sets and treasure groups
- character profiles and story context
- trading and Vs. Mode rules

Site content is © Landon and the individual contributors, and is described by the site as an unofficial fan page.

### 2. [GameFAQs — Knight of Lodis guides](https://gamefaqs.gamespot.com/gba/468482-tactics-ogre-the-knight-of-lodis/faqs)

The live GameFAQs page blocks automated requests, so the guide index and individual guides were read through the [Internet Archive / Wayback Machine](https://web.archive.org/). Guides consulted:

| Guide | Author | Used for |
| --- | --- | --- |
| Biorhythm Mechanics FAQ | Terence Fergusson | Biorhythm model, in-game calendar, Luck thresholds, emblem effects |
| Shop List | Shotgunnova | Shop inventories, prices and availability windows |
| Guide and Walkthrough | Shotgunnova | Walkthrough cross-check, game trivia |
| Special Characters FAQ | Mibel83 | Character elements, alignments, birthdays and recruitment |
| War Trophy List | X_ProwL | Per-battle trophy drops and goth payouts |
| A+ Ending Guide | jquisenberry | Exact A+ ending requirements |
| Base Stats Guide | Salasar_Elerita | Growth cross-checks |

Guide text is © the respective authors. **No guide text is reproduced here** — only factual game data is recorded, paraphrased into original wording. See the in-app [Sources & Credits](src/app/sources/page.tsx) page for the same information presented to readers.

### 3. [Almar's Guides — Knight of Lodis data lists](https://www.almarsguides.com/retro/walkthroughs/gba/games/tacticsogretheknightoflodis/)

A third, dedicated reference discovered during a later research pass. Its author extracted the lists directly from the game ROM and cross-checked them against other sources. Used for:

- the enemy bestiary (name, class, level range, element, alignment and gender for 85 names / 554 ROM entries)
- class movement values
- controller layout and button combinations
- an independent growth cross-check: 29 of 31 comparable classes match the tacticsogre.com numbers exactly, and named bosses match the GameFAQs war trophy guide

Four characters have different element or alignment values between the GameFAQs character guide and this ROM list (Cybil, Lobelia, Glycinia and Saia). The wiki shows both readings rather than silently choosing one.

Content is © Almar's Guides. Only factual values are recorded; source wording is not copied.

### Why not Wikipedia

No Wikipedia article was used. Its coverage is general and cannot supply class growth tables, ROM-derived enemy data, shop inventories or per-battle rewards. Every source above is dedicated specifically to this game.

### Merge rules

- Facts present in both sources were cross-checked.
- Where the sources disagree (notably battle numbering between the trophy guide and the map index), the wiki says so explicitly.
- GameFAQs fills the gaps left by tacticsogre.com: hidden biorhythm maths, shop data, character attributes, war trophies and A+ conditions.
- Every page shows source badges, and every data record carries a `sources` field.

## What is in the wiki

| Section | Route | Contents |
| --- | --- | --- |
| Overview | `/` | Landing page with quick stats and source summaries |
| Characters | `/characters` | Recruits, story figures and bosses |
| Classes | `/classes` | Requirements, growth, abilities, editorial ratings |
| Items & Equipment | `/items` | Consumables, weapons, armour, accessories |
| Spells | `/spells` | Six elements, missile / area / support / global / summon |
| Emblems | `/emblems` | Requirements, effects and trainability |
| Battle Atlas | `/atlas` | Shared battles and both story routes with war trophies |
| Quests | `/quests` | Unlocks, fees, turn rewards and prize ranks A–J |
| Secrets & Endings | `/secrets` | Tips, codes, treasure, fortune teller, item sets, endings |
| Multiplayer | `/multiplayer` | Trading, Vs. Mode scoring, prizes and team building |
| Mechanics | `/mechanics` | Biorhythm, Luck, calendar, persuasion, hiring, elements, controls |
| Bestiary | `/bestiary` | ROM-derived enemy roster with levels, element, alignment and gender |
| Sources & Credits | `/sources` | Attribution, merge methodology and legal notice |

## Features

- **Light and dark themes:** Light is called Parchment and dark is called Obsidian. Use the theme button in the header to choose **System**, **Light** or **Dark**. System follows your device's `prefers-color-scheme` setting and updates live if it changes. The choice is saved in `localStorage` under `kod-theme`.
- **Global search:** press `/` or `⌘/Ctrl + K`, then type. Arrow keys and Enter navigate results.
- **Per-page filters:** every long list can be filtered by text and category without a network request.
- **Type-safe data:** all records live in `src/data` and are typed in `src/lib/types.ts`.
- **No image hotlinking:** the original sites' artwork is not bundled or fetched, avoiding broken links and copyright issues.

## Getting started

Requirements: Node.js 20.9 or newer (developed on Node 26) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

Type check:

```bash
npm run typecheck
```

## Project structure

```text
src/
  app/           App Router pages and global CSS
  components/    Header, sidebar, footer, shared UI, filters
  data/          Typed reference data, one module per section
  lib/           Types and navigation configuration
```

## Open source & license

The **code in this repository** is released under the [MIT License](LICENSE). You are free to use, modify and redistribute it, including commercially, provided the license notice is retained.

The **reference data** is original prose describing factual game information. The underlying fan-site wording and guide text belong to their respective authors and are not included. Tactics Ogre, Ogre Battle, Knight of Lodis and Game Boy Advance are trademarks of their owners; this project makes no claim to them.

If you are a source author and want a correction or removal, open an issue and it will be handled promptly.

## Contributing

Pull requests are welcome. If you are adding game data:

1. put structured records in the matching `src/data/*.ts` module,
2. include the `sources` field,
3. write summaries in your own words, in English,
4. add the entry to `src/data/search.ts` if it should be globally searchable,
5. run `npm run typecheck` and `npm run build` before opening the PR.
