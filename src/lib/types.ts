export type SourceKey = "tacticsogre" | "gamefaqs" | "almars" | "both";

export type Element = "Fire" | "Wind" | "Earth" | "Water" | "Virtue" | "Bane" | "Any" | "None";

export type Alignment = "Lawful" | "Neutral" | "Chaotic" | "Any";

export interface Growth {
  hp: number;
  mp: number;
  str: number;
  int: number;
  agi: number;
}

export interface SourceRef {
  key: SourceKey;
  note?: string;
}

export interface Character {
  id: string;
  name: string;
  epithet: string;
  born?: string;
  bornNote?: string;
  element: Element;
  alignment: Alignment;
  class: string;
  join: string;
  summary: string;
  growth?: Growth;
  tip?: string;
  sources: SourceKey[];
  spoiler?: boolean;
}

export type ClassCategory =
  | "Unisex"
  | "Male"
  | "Female"
  | "Demi-human"
  | "Transmigration"
  | "Undead"
  | "Beast"
  | "Dragon"
  | "Netherworld";

export interface GameClass {
  id: string;
  name: string;
  category: ClassCategory;
  element: Element[];
  requirement: string;
  bestWeapon: string;
  ability: string;
  growth: Growth;
  rating: number;
  note: string;
  sources: SourceKey[];
}

export type ItemCategory =
  | "Curative"
  | "Offensive"
  | "Stat"
  | "Sword"
  | "Thrusting Sword"
  | "Katana"
  | "Bow"
  | "Staff / Wand"
  | "Fan"
  | "Axe / Hammer"
  | "Whip / Flail"
  | "Spear"
  | "Shield"
  | "Armor"
  | "Helmet"
  | "Shoes"
  | "Accessory";

export interface Item {
  id: string;
  name: string;
  category: ItemCategory;
  element?: Element;
  power?: number;
  range?: number;
  physDef?: number;
  spellDef?: number;
  effect: string;
  source: SourceKey;
}

export type SpellType = "Missile" | "Area" | "Support" | "Global" | "Summon";

export interface Spell {
  id: string;
  name: string;
  element: Element;
  type: SpellType;
  mp: number;
  range?: number;
  aoe?: string;
  description: string;
  source: SourceKey;
}

export interface Emblem {
  id: string;
  name: string;
  requirement: string;
  effect: string;
  note?: string;
  trainable: boolean;
  source: SourceKey;
}

export interface Quest {
  id: string;
  name: string;
  unlock: string;
  fee: number;
  enemyLevel: number;
  boss: string;
  note: string;
  spell?: string;
  sources: SourceKey[];
}

export interface Battle {
  id: string;
  route: "A" | "B" | "Shared";
  number: string;
  location: string;
  chapter?: number;
  goth: number;
  trophies: string[];
  note?: string;
  sources: SourceKey[];
}

export interface SearchEntry {
  title: string;
  href: string;
  section: string;
  excerpt: string;
  tags: string[];
}
