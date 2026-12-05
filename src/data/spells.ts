import type { Spell } from "@/lib/types";

/** Spell list transcribed from the elements reference on tacticsogre.com. */
export const spells: Spell[] = [
  // Wind
  { id: "air-blade", name: "Air Blade", element: "Wind", type: "Missile", mp: 6, range: 7, aoe: "1", description: "Spinning ring of wind.", source: "tacticsogre" },
  { id: "harnellas-influence", name: "Harnella's Influence", element: "Wind", type: "Global", mp: 10, description: "Strengthens Wind and weakens Earth across the field.", source: "tacticsogre" },
  { id: "thunder-flare", name: "Thunder Flare", element: "Wind", type: "Area", mp: 12, range: 6, aoe: "1–5", description: "Lightning strike; area grows with the caster's INT.", source: "tacticsogre" },
  { id: "summon-tempest", name: "Summon Tempest", element: "Wind", type: "Global", mp: 15, description: "Calls a storm over the battlefield.", source: "tacticsogre" },
  { id: "haste", name: "Haste", element: "Wind", type: "Support", mp: 20, range: 7, aoe: "1", description: "Temporarily raises speed and extends movement range.", source: "tacticsogre" },
  { id: "teleport", name: "Teleport", element: "Wind", type: "Support", mp: 25, range: 1, aoe: "1", description: "Moves an ally instantly. Exclusive to route A via the Cape Urodela choice.", source: "both" },
  { id: "thunderbird", name: "Thunderbird", element: "Wind", type: "Summon", mp: 35, range: 5, aoe: "13", description: "Summons the spirit of lightning; count scales with INT.", source: "tacticsogre" },

  // Fire
  { id: "fireball", name: "Fireball", element: "Fire", type: "Missile", mp: 6, range: 7, aoe: "1", description: "Damages foes, burns grass and melts snow.", source: "tacticsogre" },
  { id: "zoshonels-influence", name: "Zoshonel's Influence", element: "Fire", type: "Global", mp: 10, description: "Strengthens Fire and weakens Water.", source: "tacticsogre" },
  { id: "firestorm", name: "Firestorm", element: "Fire", type: "Area", mp: 12, range: 6, aoe: "1–5", description: "Pillars of fire; also burns fields and melts snow.", source: "tacticsogre" },
  { id: "ray-of-paralysis", name: "Ray of Paralysis", element: "Fire", type: "Support", mp: 15, range: 7, aoe: "1–5", description: "Paralysing ray with a radius that grows with INT.", source: "tacticsogre" },
  { id: "clear-sky", name: "Clear Sky", element: "Fire", type: "Global", mp: 15, description: "Dispels wind and rain.", source: "tacticsogre" },
  { id: "molten-blade", name: "Molten Blade", element: "Fire", type: "Support", mp: 20, range: 7, aoe: "1", description: "Temporarily strengthens an ally's weapon.", source: "tacticsogre" },
  { id: "salamander", name: "Salamander", element: "Fire", type: "Summon", mp: 35, range: 5, aoe: "13", description: "Summons the spirit of fire.", source: "tacticsogre" },

  // Earth
  { id: "acid-vapor", name: "Acid Vapor", element: "Earth", type: "Missile", mp: 6, range: 7, aoe: "1", description: "Corrosive vapour that eats away at the target.", source: "tacticsogre" },
  { id: "berthes-influence", name: "Berthe's Influence", element: "Earth", type: "Global", mp: 10, description: "Strengthens Earth and weakens Wind.", source: "tacticsogre" },
  { id: "crag-crush", name: "Crag Crush", element: "Earth", type: "Area", mp: 12, range: 6, aoe: "1–5", description: "Falling boulders damage foes.", source: "tacticsogre" },
  { id: "constrain", name: "Constrain", element: "Earth", type: "Support", mp: 20, range: 7, aoe: "1", description: "Lowers speed and changes the target's movement type.", source: "tacticsogre" },
  { id: "hurdle-wall", name: "Hurdle Wall", element: "Earth", type: "Support", mp: 20, range: 7, aoe: "1", description: "Moves an ally to an adjacent panel regardless of elevation.", source: "tacticsogre" },
  { id: "petrifying-cloud", name: "Petrifying Cloud", element: "Earth", type: "Support", mp: 25, range: 7, aoe: "1–5", description: "Gas that turns foes to stone; area grows with INT.", source: "tacticsogre" },
  { id: "gnome", name: "Gnome", element: "Earth", type: "Summon", mp: 35, range: 5, aoe: "13", description: "Summons the spirit of earth.", source: "tacticsogre" },

  // Water
  { id: "ice-javelin", name: "Ice Javelin", element: "Water", type: "Missile", mp: 6, range: 7, aoe: "1", description: "Piercing spear of ice.", source: "tacticsogre" },
  { id: "purify", name: "Purify", element: "Water", type: "Support", mp: 10, range: 7, aoe: "1", description: "Cures paralysis, charm, sleep, confusion and poison.", source: "tacticsogre" },
  { id: "gruezas-influence", name: "Grueza's Influence", element: "Water", type: "Global", mp: 10, description: "Strengthens Water and weakens Fire.", source: "tacticsogre" },
  { id: "ice-field", name: "Ice Field", element: "Water", type: "Area", mp: 12, range: 6, aoe: "1–5", description: "Freezes the air to damage foes.", source: "tacticsogre" },
  { id: "slumber-mist", name: "Slumber Mist", element: "Water", type: "Support", mp: 15, range: 7, aoe: "1–5", description: "Chilling breeze that lures foes to sleep.", source: "tacticsogre" },
  { id: "poison-squall", name: "Poison Squall", element: "Water", type: "Support", mp: 20, range: 6, aoe: "1–5", description: "Toxic rain that damages and poisons.", source: "tacticsogre" },
  { id: "fenrir", name: "Fenrir", element: "Water", type: "Summon", mp: 35, range: 5, aoe: "13", description: "Summons the spirit of ice.", source: "tacticsogre" },

  // Virtue
  { id: "lightning-bow", name: "Lightning Bow", element: "Virtue", type: "Missile", mp: 6, range: 7, aoe: "1", description: "Bolt of electrical energy.", source: "tacticsogre" },
  { id: "heal", name: "Heal", element: "Virtue", type: "Support", mp: 8, range: 7, aoe: "1", description: "Restores HP to the living and damages undead.", source: "tacticsogre" },
  { id: "cleanse", name: "Cleanse", element: "Virtue", type: "Support", mp: 10, range: 7, aoe: "1", description: "Removes stone, paralysis, charm, sleep and confusion.", source: "tacticsogre" },
  { id: "heal-plus", name: "Heal Plus", element: "Virtue", type: "Support", mp: 12, range: 6, aoe: "1–5", description: "Heals several characters at once (not undead).", source: "tacticsogre" },
  { id: "faith", name: "Faith", element: "Virtue", type: "Global", mp: 15, description: "Purifies hearts and banishes undead about to revive.", source: "tacticsogre" },
  { id: "tranquilize", name: "Tranquilize", element: "Virtue", type: "Global", mp: 15, description: "Negates support and fear effects.", source: "tacticsogre" },
  { id: "full-heal", name: "Full Heal", element: "Virtue", type: "Support", mp: 18, range: 1, aoe: "1", description: "Completely restores one target's HP.", source: "tacticsogre" },
  { id: "exorcism", name: "Exorcism", element: "Virtue", type: "Area", mp: 25, range: 5, aoe: "1–5", description: "Banishes undead permanently; does not affect reviving undead.", source: "tacticsogre" },
  { id: "resurrection", name: "Resurrection", element: "Virtue", type: "Support", mp: 25, description: "Returns a soul through prayer.", source: "tacticsogre" },
  { id: "divine-radiance", name: "Divine Radiance", element: "Virtue", type: "Area", mp: 30, range: 7, aoe: "1", description: "Massive single-target holy damage.", source: "tacticsogre" },
  { id: "ignis-fatuus", name: "Ignis Fatuus", element: "Virtue", type: "Summon", mp: 35, range: 5, aoe: "13", description: "Summons the spirit of light.", source: "tacticsogre" },
  { id: "star-tiara", name: "Star Tiara", element: "Virtue", type: "Area", mp: 0, description: "Eleanor's signature attack, learned once her INT reaches 170.", source: "both" },

  // Bane
  { id: "nightmare", name: "Nightmare", element: "Bane", type: "Area", mp: 8, range: 7, aoe: "1", description: "Damages a foe with malignant visions and induces sleep.", source: "tacticsogre" },
  { id: "enfeeble", name: "Enfeeble", element: "Bane", type: "Area", mp: 15, range: 4, aoe: "1", description: "Absorbs HP from the target.", source: "tacticsogre" },
  { id: "fluid-magic", name: "Fluid Magic", element: "Bane", type: "Support", mp: 8, range: 7, aoe: "1", description: "Transfers MP to an ally.", source: "tacticsogre" },
  { id: "brain-sap", name: "Brain Sap", element: "Bane", type: "Area", mp: 15, range: 4, aoe: "1", description: "Absorbs MP from the target.", source: "tacticsogre" },
  { id: "cursed-existence", name: "Cursed Existence", element: "Bane", type: "Global", mp: 15, description: "The evil god Asmodee immediately resurrects the undead.", source: "tacticsogre" },
  { id: "fiends-grip", name: "Fiend's Grip", element: "Bane", type: "Area", mp: 18, range: 6, aoe: "1–5", description: "An evil spirit rends foes; area scales with INT.", source: "tacticsogre" },
  { id: "time-flux", name: "Time Flux", element: "Bane", type: "Support", mp: 25, range: 6, aoe: "1", description: "Grants a second turn. Exclusive to route B via the Cape Urodela choice.", source: "both" },
  { id: "necromancy", name: "Necromancy", element: "Bane", type: "Support", mp: 25, description: "Revives characters killed in battle as undead if cast before the battle ends.", source: "tacticsogre" },
];

export const spellElements = ["Wind", "Fire", "Earth", "Water", "Virtue", "Bane"] as const;
export const spellTypes = ["Missile", "Area", "Support", "Global", "Summon"] as const;
