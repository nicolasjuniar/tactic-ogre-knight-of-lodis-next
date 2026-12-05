export interface Tip {
  title: string;
  body: string;
}

export interface FortuneQuestion {
  asker: string;
  question: string;
  answers: { label: string; points: number; alignment?: string }[];
}

export interface PointReward {
  range: string;
  troops: string;
  items: string;
  stats: string;
}

export interface Ending {
  id: string;
  name: string;
  requirement: string;
  note?: string;
}

export interface ItemSet {
  name: string;
  pieces: string[];
  effect: string;
}

export interface GlyciniaSpot {
  location: string;
  chapter: string;
  equipment: string;
}

export const tips: Tip[] = [
  {
    title: "Isolate your targets",
    body: "Single out isolated or weak enemies. You take less counterattack damage and can position the rest of the squad more efficiently.",
  },
  {
    title: "Spears and whips reach past the front line",
    body: "Both work at range without a counterattack, but deal half damage there. A spear passes through two adjacent characters while a whip hits only one — two spear users can counterattack through the same enemy for extra damage.",
  },
  {
    title: "Check compatibility before persuading",
    body: "Swordmasters persuade Archers and Ninjas easily. Female-only classes have a wider compatibility spread. Carry the Arbitration emblem when nothing matches, and lower the target below one third HP — no need to leave it at one hit point. Save before attempting.",
  },
  {
    title: "Mobility wins maps",
    body: "Flight and warp accessories ignore obstacles and elevation. Warp items are best on melee units such as Swordmasters, Knights and Dragoons that otherwise cannot reach fragile targets.",
  },
  {
    title: "Castle battles split the army",
    body: "At Ostorea and Angel's Headstone your force is divided and each half must fight its own side. An army of eight or fewer can go down a single path and skip the other, but you will miss items and spells at Ostorea.",
  },
  {
    title: "Shaher's final form",
    body: "Keep everyone above roughly 120 HP and heal anyone below 150 immediately. Two main attackers with guards beside them work well. His slash only hits adjacent panels; killing two minions each turn keeps him using Decent rather than attacking. Protect Alphonse above all.",
  },
];

export const nameCodes = [
  { name: "MUSIC.ON", region: "English", effect: "Unlocks music test mode; more tracks open after clearing the game." },
  { name: "MUSIC_ON", region: "Japanese", effect: "Unlocks music test mode." },
  { name: "DEL.DATA", region: "English", effect: "Deletes all save data. Use with extreme care." },
  { name: "DEL_DATA", region: "Japanese", effect: "Deletes all save data. Use with extreme care." },
];

export const treasureGroups = [
  {
    name: "Group 1",
    high: ["Great Bow", "Estoc", "Trident", "Battle Fan", "Claymore", "Leather Whip", "Magic Salve", "Healing Salve", "Altar of Resurrection"],
    medium: ["Halt Hammer", "Rapier", "Pike", "Great Bow", "Leather Whip", "Healing Leaf", "Magic Seed", "Antidote", "Healing Seed", "Altar of Resurrection"],
    low: ["Short Sword", "Short Bow", "Scipplay's Staff", "Leather Whip", "Francisca", "Magic Leaf", "Healing Leaf", "Altar of Resurrection"],
  },
  {
    name: "Group 2",
    high: ["Trident", "Angel Fruit", "Magic Essence", "Healing Essence", "Sword Emblem", "Crown of Intellect", "Stone of Swiftness", "Sorcerer's Cup", "Cup of Life", "Altar of Resurrection"],
    medium: ["Great Bow", "Claymore", "Antidote", "Magic Salve", "Healing Salve", "Sword Emblem", "Wisdom Fruit", "Crown of Intellect", "Cup of Life", "Sorcerer's Cup", "Stone of Swiftness", "Altar of Resurrection"],
    low: ["Composite Bow", "Estoc", "Revive Stone", "Wisdom Fruit", "Magic Seed", "Healing Seed", "Altar of Resurrection"],
  },
  {
    name: "Group 3",
    high: ["Orb", "Sacrificial Doll", "Seraph's Plume", "Sacred Stone of Bliss", "Savage Bugle", "Mirror of the Gods", "Urn of Chaos", "Tome of Discipline", "Spirit Fruit", "Coral Harp"],
    medium: ["Coral Harp", "Orb", "Seraph's Plume", "Sacrificial Doll", "Healing Salve", "Magic Essence", "Angel Fruit", "Savage Bugle", "Spirit Fruit", "Mirror of the Gods", "Tome of Discipline", "Magic Seed", "Magic Salve", "Healing Seed", "Healing Salve"],
    low: ["Coral Harp", "Savage Bugle", "Wisdom Fruit", "Urn of Chaos", "Mirror of the Gods"],
  },
];

export const fortuneQuestions: FortuneQuestion[] = [
  {
    asker: "The Bearer",
    question: "Bear which burden?",
    answers: [
      { label: "Resolve", points: 0 },
      { label: "Truth", points: -1 },
      { label: "Sacrifice", points: 1 },
      { label: "Affection", points: -1 },
    ],
  },
  {
    asker: "The Wanderer",
    question: "Walk which path?",
    answers: [
      { label: "Belief", points: -1, alignment: "Neutral" },
      { label: "Freedom", points: 0, alignment: "Neutral" },
      { label: "Wealth", points: 0, alignment: "Lawful" },
      { label: "Longevity", points: 1, alignment: "Chaotic" },
    ],
  },
  {
    asker: "The Builder",
    question: "Design which plan?",
    answers: [
      { label: "Strife", points: 1 },
      { label: "Wisdom", points: 1 },
      { label: "Hatred", points: -1 },
      { label: "Prosperity", points: 0 },
    ],
  },
  {
    asker: "The Sage",
    question: "Swear which oath?",
    answers: [
      { label: "Purity", points: -1, alignment: "Lawful" },
      { label: "Revenge", points: 1, alignment: "Chaotic" },
      { label: "Victory", points: 1, alignment: "Neutral" },
      { label: "Fruition", points: 0, alignment: "Chaotic" },
    ],
  },
  {
    asker: "The Leader",
    question: "Share which vision?",
    answers: [
      { label: "Sadness", points: 0, alignment: "Neutral" },
      { label: "Mercy", points: -1, alignment: "Lawful" },
      { label: "Bliss", points: -1, alignment: "Chaotic" },
      { label: "Terror", points: 1, alignment: "Lawful" },
    ],
  },
  {
    asker: "The Almighty",
    question: "Shape which future?",
    answers: [
      { label: "Glory", points: 1 },
      { label: "Peace", points: 0 },
      { label: "Change", points: 0 },
      { label: "Control", points: -1 },
    ],
  },
];

export const pointRewards: PointReward[] = [
  { range: "+6 to +4", troops: "Ninja, Archer, 2 Soldiers", items: "Long Sword, 20 Healing Leaves, 2 Healing Seeds, 3 Altars of Resurrection", stats: "HP +10, STR +10, AGI +4" },
  { range: "+3 to +1", troops: "Wizard, Archer, 2 Soldiers", items: "20 Healing Leaves, 2 Magic Leaves, 3 Altars of Resurrection", stats: "HP +4, MP +6, STR +4, INT +4, AGI +6" },
  { range: "0 to -3", troops: "Cleric, Ninja, 2 Soldiers", items: "Rapier, 10 Healing Leaves, 4 Magic Leaves, 3 Altars of Resurrection", stats: "HP +4, MP +6, STR +4, INT +4, AGI +6" },
  { range: "-4 to -6", troops: "Wizard, Cleric, 2 Soldiers", items: "10 Healing Leaves, 6 Magic Leaves, 3 Altars of Resurrection", stats: "MP +10, INT +10, AGI +4" },
];

export const secretShop = {
  unlock: "Recruit Deneb, then bring her to Scabellum — the first town at the bottom of the map. The shop stays open even if you later lose her.",
  firecrest: "Sell five Glass Pumpkins there and the Firecrest becomes available for 32,000 goth. Sales do not need to happen in one visit and there is no purchase limit.",
};

export const specialItems = [
  { name: "Ring of the Dead", how: "In the crypt at Naris's or Rictor's castle (corner beside the broken coffin); dropped by a daemon in the snowy twin-wizard battle; or answer B to Saia's question." },
  { name: "Snapdragon", how: "Sotavento: press UP twelve times then LEFT zero times from the bottom-left corner (12,0). Belleza: (0,11) on the northern plain after burning the grass. Also dropped by a giant in the snowy twin battle and by a dragon in the Saia battle." },
  { name: "Zephyrus", how: "Visit Rana just before Ostorea in Chapter 2, or at any point in Chapter 3." },
  { name: "Orb / Circlet of Wisdom", how: "After Ostorea Castle, speak with Eleanor in Solea. Choose \"You've done your best\" for the Orb or \"I want to be with you\" for the Circlet." },
  { name: "Teleport / Time Flux", how: "Answer A at Cape Urodela for route A and Teleport, or B for route B and Time Flux." },
];

export const endings: Ending[] = [
  { id: "a-plus", name: "Ending A+", requirement: "Route A, Eleanor in the final party, under 25 hours, at least 50 kills for Alphonse, no more than 10 deaths.", note: "Adds one extra scene after the 'The End' screen, which still displays A." },
  { id: "a", name: "Ending A", requirement: "Choose A at Cape Urodela and bring Eleanor to the final battle." },
  { id: "b", name: "Ending B", requirement: "Choose B at Cape Urodela and bring Eleanor to the final battle." },
  { id: "c", name: "Ending C", requirement: "Either route, but Eleanor is NOT in the party for the final battle." },
  { id: "d", name: "Ending D", requirement: "Kill Eleanor before defeating the final boss." },
  { id: "game-over", name: "Game Over Ending", requirement: "Lose the final battle." },
];

export const itemSets: ItemSet[] = [
  { name: "Enchanted Hunting Wares", pieces: ["Sherwood Bow", "Sherwood Hat", "Forest Boots", "Grincer Coat"], effect: "Wearer's movement rises by 2.0" },
  { name: "Dragon Set", pieces: ["Dragon Helm", "Dragon Armor", "Dragon Eyes", "Dragon Shield"], effect: "Wearer can use the dragon breath matching their element" },
  { name: "Divine Armaments", pieces: ["Saint's Shield", "Freude Helm", "Southern Cross", "Oracion"], effect: "Wearer is immune to Bane spells and effects" },
  { name: "Candy Set", pieces: ["Sugar Cane", "Candy Armor", "Candy Helm", "Chocolate Shield"], effect: "Wearer recovers 10% of HP each turn" },
  { name: "Relics of the Wind", pieces: ["Notos", "Euros", "Zephyrus", "Boreas"], effect: "A matched relic set" },
  { name: "Netherworld Weapons", pieces: ["Answerer", "Tathlum", "Brionac", "Fragarach"], effect: "A matched set of four cursed weapons" },
];

export const glyciniaSpots: GlyciniaSpot[] = [
  { location: "Vespa, before Formido Fortress", chapter: "Chapter 1", equipment: "Short Bow, Ice Chain, Glass Pumpkin, Dragon Gem" },
  { location: "Bison (Route A), before Arena", chapter: "Chapter 1", equipment: "Tundra Bow, Hard Leather, Cassowary Feather, Glass Pumpkin" },
  { location: "Sufrir (Route B), before Arena", chapter: "Chapter 1", equipment: "Dragon Gem Sword, Hard Leather, Cassowary Feather, Glass Pumpkin" },
  { location: "Aquila Volcano, before Vespa", chapter: "Chapter 2", equipment: "Short Bow, Peregrine Mail, Glass Pumpkin, Dragon Gem" },
  { location: "Vespa, before Haena", chapter: "Chapter 2", equipment: "Holy Comet, Hard Leather, Cassowary Feather, Glass Pumpkin" },
  { location: "Haena, before Ostorea Castle", chapter: "Chapter 2", equipment: "Ripple's Staff, Hard Leather, Dragon Gem, Glass Pumpkin" },
  { location: "Lutra, before Angel's Headstone", chapter: "Chapter 3", equipment: "Crescente, Hard Leather, Dragon Gem, Glass Pumpkin" },
];

export const fortunes = [
  { name: "Absentmindedness", text: "A small mistake can lead to big trouble; leave things to your comrades." },
  { name: "Anxiousness", text: "You may not be your usual self. It does not hurt to rely on others." },
  { name: "A clear mind", text: "Be assertive, but mindful of others." },
  { name: "A strong will", text: "You will bear many hardships, but do not dwell on them." },
  { name: "A warm heart", text: "Forgive a comrade's blunders — you may make one yourself." },
  { name: "Clouded judgement", text: "Avoid foolish pursuits and dangerous places." },
  { name: "Coincidence", text: "Unexpected success may find you. Stay aware of your surroundings." },
  { name: "Confidence", text: "Things will go your way, but do not be hasty." },
  { name: "Discontent", text: "Ordinary days are saved by your comrades." },
  { name: "Dissatisfaction", text: "Avoid the easy way out even when it feels like a hassle." },
  { name: "Endurance", text: "Personal glory is not everything. Think about what matters." },
  { name: "Enlightenment", text: "A shortcut to success is near, but do not get cocky." },
  { name: "Enrichment", text: "Mind the outcomes of your actions and challenge yourself." },
  { name: "Enthusiasm", text: "Bold action may bring luck. Do not be stubborn." },
  { name: "Fatigue", text: "Do not force yourself too hard; wait for better luck." },
  { name: "Focus", text: "Concentrate on a single goal and avoid distractions." },
  { name: "Hesitation", text: "Your actions may be inefficient. Lend others a hand." },
  { name: "Idleness", text: "Do not slack off. Remember your original purpose." },
  { name: "Irritations", text: "If plans go wrong, try a different perspective." },
  { name: "Liveliness", text: "Try something new; unexpected results may follow." },
  { name: "Luck", text: "Small mistakes will not hurt you. Remember to help your friends." },
  { name: "Luck (II)", text: "You will succeed in any endeavour. Keep a positive attitude." },
  { name: "Misjudgement", text: "Your actions may be for nothing. Watch your enemies." },
  { name: "Misunderstanding", text: "Good intentions may be misread. Proceed with care." },
  { name: "Optimism", text: "Push a little harder, but know your limits." },
  { name: "Overconfidence", text: "Do not overestimate yourself. Decide carefully." },
  { name: "Possibility", text: "Act calmly and stay alert to others." },
  { name: "Prosperity", text: "Never give up; you will regain momentum." },
  { name: "Restlessness", text: "You are prone to error. Think before you act." },
  { name: "Running Backwards", text: "Good things seem to happen to everyone else." },
  { name: "Self-contempt", text: "Ignore the small things and let worries go." },
  { name: "Slump", text: "Relax and think things over. Sometimes waiting is best." },
  { name: "Sorry! ... Unlucky", text: "Everything seems to go wrong. Lie low for a while." },
  { name: "Stability", text: "Satisfactory results follow if you seize the chance." },
  { name: "Tranquility", text: "Things will go more smoothly than expected. Relax." },
  { name: "Vivacity", text: "Many chances to use your talents. Always do your best." },
];
