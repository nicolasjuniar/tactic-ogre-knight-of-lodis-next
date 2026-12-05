import type { Quest } from "@/lib/types";

export const prizePool: { rank: string; prizes: string[] }[] = [
  { rank: "A", prizes: ["Angel Fruit", "Brionac", "Orb", "Kerykeion", "Saint's Shield", "Southern Cross", "Oracion", "Sorcerer's Cup"] },
  { rank: "B", prizes: ["Sacred Stone of Bliss", "Balmung", "Dowsing Rod", "Freude Helm", "Reincarnation", "Sherwood Bow", "Holy Crown", "Cup of Life"] },
  { rank: "C", prizes: ["Grincer Coat", "Pure-White Dress", "Ring of Flight", "Warp Shoes", "Yomogi-u", "Warp Ring", "Firedrake Sword", "Yu-giri"] },
  { rank: "D", prizes: ["Earth Dragon Axe", "Thunder Shield", "Flame Shield", "Earth Shield", "Ice Shield", "Sword Emblem", "Crown of Intellect", "Stone of Swiftness"] },
  { rank: "E", prizes: ["Prox", "Flame Flail", "Hammer of Tears", "Glass Pumpkin", "Rapture Rose", "Peridot Sword", "Needle of Light", "Caldia"] },
  { rank: "F", prizes: ["Volcaetus", "Peregrine Mail", "Phoenix Mail", "Nathalork Mail", "Ice Wand", "Dragon Gem Sword", "Sandstorm Bow", "Flame Bow"] },
  { rank: "G", prizes: ["Tundra Bow", "Hyacinth Fan", "Earth Wand", "Beast Whip", "Leviathan Mail", "Brigandine", "Earth Leather", "Flame Leather"] },
  { rank: "H", prizes: ["Fire Wand", "Thunder Chain", "Ice Chain", "Wind Garb", "Fire Garb", "Earth Garb", "Wind Wand", "Robe of Abyss"] },
  { rank: "I", prizes: ["Wind Ring", "Firedrake Ring", "Earth Ring", "Water Ring", "Water Garb", "Pointy Hat", "Sacrificial Doll", "Seraph's Plume"] },
  { rank: "J", prizes: ["Ring of Flotation", "Wisdom Fruit", "Spirit Fruit", "Tome of Discipline", "Urn of Chaos", "Mirror of the Gods", "Healing Essence", "Magic Essence"] },
];

export interface TurnReward {
  turns: string;
  goth: number;
  rank: string;
}

export const quests: (Quest & { leaderRewards: TurnReward[] })[] = [
  {
    id: "numida-chronology",
    name: "Numida Chronology",
    unlock: "After the fourth battle at Formido Fortress",
    fee: 0,
    enemyLevel: 15,
    boss: "Female ninja",
    note: "The entry quest. Kill the leader for one prize; kill every enemy for three.",
    leaderRewards: [
      { turns: "1–3", goth: 1200, rank: "F" },
      { turns: "4–5", goth: 1000, rank: "F" },
      { turns: "6–7", goth: 700, rank: "F" },
      { turns: "8–9", goth: 500, rank: "G" },
      { turns: "10–11", goth: 400, rank: "H" },
      { turns: "12–15", goth: 300, rank: "H" },
      { turns: "16–20", goth: 200, rank: "H" },
      { turns: "21–25", goth: 100, rank: "I" },
    ],
    sources: ["tacticsogre"],
  },
  {
    id: "epic-of-tinea",
    name: "Epic of Tinea",
    unlock: "Defeat the volcano stage",
    fee: 3000,
    enemyLevel: 20,
    boss: "Valkyrie",
    note: "A Glass Pumpkin can be obtained by finishing in 7 turns; it may take a few attempts.",
    leaderRewards: [
      { turns: "1–3", goth: 5000, rank: "E" },
      { turns: "4–5", goth: 4500, rank: "E" },
      { turns: "6–7", goth: 3500, rank: "E" },
      { turns: "8–9", goth: 3000, rank: "F" },
      { turns: "10–11", goth: 2500, rank: "F" },
      { turns: "12–15", goth: 2000, rank: "G" },
      { turns: "16–20", goth: 1500, rank: "G" },
      { turns: "21–25", goth: 1000, rank: "H" },
    ],
    sources: ["tacticsogre"],
  },
  {
    id: "cave-exploration",
    name: "Cave Exploration",
    unlock: "Clear the castle where you fight Naris or Rictor",
    fee: 6000,
    enemyLevel: 25,
    boss: "Warlock",
    note: "Clearing this under 10 turns opens Batraal Chronology.",
    leaderRewards: [
      { turns: "1–3", goth: 10000, rank: "C" },
      { turns: "4–5", goth: 9000, rank: "C" },
      { turns: "6–7", goth: 7500, rank: "C" },
      { turns: "8–9", goth: 6000, rank: "D" },
      { turns: "10–11", goth: 5500, rank: "D" },
      { turns: "12–15", goth: 5000, rank: "E" },
      { turns: "16–20", goth: 4000, rank: "E" },
      { turns: "21–25", goth: 3500, rank: "F" },
    ],
    sources: ["tacticsogre"],
  },
  {
    id: "batraal-chronology",
    name: "Batraal Chronology",
    unlock: "Clear Cave Exploration in under 10 turns",
    fee: 15000,
    enemyLevel: 30,
    boss: "Swordmaster",
    note: "Beating it awards the Lachesis special attack. Defeat it within 5 turns to unlock Tundra Geology.",
    spell: "Lachesis",
    leaderRewards: [
      { turns: "1–3", goth: 22000, rank: "B" },
      { turns: "4–5", goth: 20000, rank: "B" },
      { turns: "6–7", goth: 18000, rank: "B" },
      { turns: "8–9", goth: 15000, rank: "C" },
      { turns: "10–11", goth: 12000, rank: "C" },
      { turns: "12–15", goth: 10000, rank: "C" },
      { turns: "16–20", goth: 9000, rank: "D" },
      { turns: "21–25", goth: 8000, rank: "E" },
    ],
    sources: ["both"],
  },
  {
    id: "tundra-geology",
    name: "Tundra Geology",
    unlock: "Defeat Batraal Chronology in 5 turns or less",
    fee: 28000,
    enemyLevel: 35,
    boss: "Priest equipped with the Firecrest",
    note: "The hardest quest and the source of the Clotho special attack. Earning 10,000 goth or more in a quest also grants Necromancy.",
    spell: "Clotho",
    leaderRewards: [
      { turns: "1–3", goth: 38000, rank: "A" },
      { turns: "4–5", goth: 34000, rank: "A" },
      { turns: "6–7", goth: 30000, rank: "A" },
      { turns: "8–9", goth: 28000, rank: "B" },
      { turns: "10–11", goth: 26000, rank: "B" },
      { turns: "12–15", goth: 24000, rank: "C" },
      { turns: "16–20", goth: 22000, rank: "C" },
      { turns: "21–25", goth: 20000, rank: "D" },
    ],
    sources: ["both"],
  },
];

export const questRules = [
  "Each quest has a fixed deadline in days; shorter deadlines give better prizes.",
  "Choose 'Kill the leader' for one prize or 'Kill all enemies' for three.",
  "Prize ranks run from A (best) to J (lowest).",
  "Some quests require a non-refundable entry fee.",
  "Characters who die during a quest return to life when it ends.",
  "Quests can be repeated as many times as you like.",
];
