export interface SourceSite {
  id: "tacticsogre" | "gamefaqs" | "almars";
  name: string;
  url: string;
  description: string;
  usedFor: string[];
  credit: string;
}

export const sources: SourceSite[] = [
  {
    id: "tacticsogre",
    name: "tacticsogre.com",
    url: "https://www.tacticsogre.com/",
    description:
      "A long-running unofficial fan site for the Ogre Battle Saga, maintained by Landon. Its Knight of Lodis section provides class data, item lists, emblems, quests, secrets and character profiles.",
    usedFor: [
      "Class requirements, stat growth and ability notes",
      "Item, equipment and spell catalogues",
      "Emblem requirements and effects",
      "Quest tables and reward tiers",
      "Secrets, endings, treasure and item sets",
      "Character profiles and story context",
      "Multiplayer and Vs. Mode rules",
    ],
    credit:
      "Site content © Landon and individual contributors. Unofficial fan page, not affiliated with any game company.",
  },
  {
    id: "gamefaqs",
    name: "GameFAQs — Knight of Lodis guides",
    url: "https://gamefaqs.gamespot.com/gba/468482-tactics-ogre-the-knight-of-lodis/faqs",
    description:
      "Community-written guides hosted by GameFAQs. This wiki cross-references the guide index and several individual guides to fill gaps left by the other source.",
    usedFor: [
      "Biorhythm and hidden Luck mechanics (Terence Fergusson)",
      "Shop inventory and prices (Shotgunnova)",
      "Special character element, alignment and recruitment details (Mibel83)",
      "War trophy drops by battle (X_ProwL)",
      "A+ ending requirements (jquisenberry)",
      "Guide index, battle map index and game release data",
    ],
    credit:
      "Guide text © the respective authors. Used as factual reference only; no guide text is reproduced here.",
  },
  {
    id: "almars",
    name: "Almar's Guides",
    url: "https://www.almarsguides.com/retro/walkthroughs/gba/games/tacticsogretheknightoflodis/",
    description:
      "A dedicated Knight of Lodis data section whose lists were extracted directly from the game ROM and cross-checked by its author against other sources. It supplies the enemy bestiary, class movement values and controller reference.",
    usedFor: [
      "Enemy name, class, level, element, alignment and gender data",
      "Class movement values",
      "Controller layout and button combinations",
      "Cross-check of class growth and boss identities",
    ],
    credit: "© Almar's Guides. ROM-derived data is used as factual reference only; page wording is not reproduced.",
  },
];

export const sourceLabels: Record<string, string> = {
  tacticsogre: "tacticsogre.com",
  gamefaqs: "GameFAQs",
  almars: "Almar's Guides",
  both: "Both sources",
};

export const gameMeta = {
  title: "Tactics Ogre: The Knight of Lodis",
  jpTitle: "Tactics Ogre Gaiden: The Knight of Lodis",
  platform: "Game Boy Advance",
  developer: "Quest",
  publisher: "Atlus",
  released: "May 11, 2002 (NA) · May 7, 2002 (JP)",
  genre: "Turn-based tactical RPG",
  franchise: "Ogre Battle Saga",
};
