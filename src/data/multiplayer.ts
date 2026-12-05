export const tradingRules = {
  canTrade: "Spells, equipment and expendable items can move between save files over a game link. Any item type can be traded for any other.",
  duplication: "Trading gear off a backup save and then overwriting that save replenishes everything traded. The receiving player can sell higher-value goods and buy more Cure Leaves to keep the exchange going.",
  cannotTradeEquipment: ["Anbicion", "Circlet of Wisdom", "Longicolnis", "Pearl Necklace", "Snapdragon Sword"],
  cannotTradeExpendables: ["Snapdragon Scroll"],
  note: "All spells are tradable.",
};

export const bannedSpells = ["Resurrection", "Time Flux", "Teleport", "Fluid Magic", "Necromancy"];

export const scoreChart = [
  { action: "Hit an enemy", points: "+2" },
  { action: "Miss an enemy", points: "−1" },
  { action: "Defeat an enemy", points: "+10" },
  { action: "One of your units is defeated", points: "−5" },
];

export const prizeTiers = [
  { score: "60 or more", prizes: ["A", "B", "H"] },
  { score: "50–59", prizes: ["B", "C", "H"] },
  { score: "40–49", prizes: ["C", "D", "H"] },
  { score: "30–39", prizes: ["D", "E", "H"] },
  { score: "20–29", prizes: ["E", "F", "H"] },
  { score: "10–19", prizes: ["F", "G", "H"] },
  { score: "−10 to 9", prizes: ["G", "H", "H"] },
  { score: "−11 or less", prizes: ["H", "H", "H"] },
];

export const prizePool: Record<string, string[]> = {
  A: ["Angel Fruit", "Winged Shoes", "Orb", "Tathlum", "Answerer"],
  B: ["Holy Comet", "Fragarach", "Reincarnation", "Crescente", "Sorcerer's Cup"],
  C: ["Rune Plate", "Dark Shield", "Sanscion", "Dragon Armor", "Reincarnation"],
  D: ["Ripple's Staff", "Bloody Cleaver", "Sword Emblem", "Matsukaze", "Gypsy Queen"],
  E: ["Sherwood Hat", "Dragon Armor", "Sword of Tiamat", "Cloak of Authority", "Black Armor"],
  F: ["Kagari-bi", "Frozen Axe", "Dragon Shield", "Earth Javelin", "Mystic Hammer"],
  G: ["Laevateinn", "Crown of Intellect", "Euros", "Thunder Bow", "Stone of Swiftness"],
  H: ["Inca Rose", "Dragon Helm", "Goblin Helm", "Fur Coat", "Forest Boots", "Saint's Garb", "Cup of Life", "Cloak of Oath", "Cursed Garment", "Chocolate Shield", "Candy Armor", "Sacred Ring", "Ring of Flotation", "Dark Ring", "Dragon Gem", "Candy Helm", "Cassowary Feather", "Tome of Discipline", "Urn of Chaos", "Healing Essence", "Magic Essence", "Altar of Resurrection", "Spirit Fruit", "Wisdom Fruit", "Healing Salve", "Magic Salve", "Mirror of the Gods", "Healing Seed", "Magic Seed"],
};

export const versusModes = [
  { name: "Kill the Leader", description: "Each player selects a leader; kill the opponent's leader to win." },
  { name: "Kill All Enemies", description: "Wipe out the opposing force. A winner must be decided within 20 turns or it is a draw." },
  { name: "5 Turn Advantage", description: "Both sides get five turns to score as much damage as possible. A point difference of 3 or less is a draw." },
];

export const teamNotes = [
  "Bring more than five characters: map, starting position and terrain all change which units are best.",
  "No items can be used, so one or two healers are usually essential unless you are running a very fast strike squad.",
  "Offensive casters hit hard with summons and Fiend's Grip but charge MP slowly. Euphaire's Energy Transfer is the only way to accelerate them since Fluid Magic and items are banned.",
  "Strong summoners include Cybil, Deneb and Elrik. Rictor combines Ignis Fatuus with Heal. Eleanor as a Siren adds summons and Star Tiara. Liches bring high defence and Fiend's Grip.",
  "Melee anchors: Swordmaster, Dragoon, Knight or Valkyrie. Ninjas are too fragile for sustained duels; Clotho and Atropos are extremely strong despite their recoil.",
  "A warp item on a melee fighter lets it get behind the enemy, raising hit rate and avoiding counters.",
  "The Necklace of Resist blocks summoned and magical attacks but not SP skills such as Thunder Arrow. A wearer cannot be healed by spells — Fairy abilities still work. It pairs especially well with Dragoon or Giant.",
  "Vs. Mode also awards most battle emblems. There is no EXP, item use, persuasion, buried treasure or revival; Mark of the Elite is not earned by winning with two or fewer characters.",
];
