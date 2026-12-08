export interface CalendarMonth {
  name: string;
  days: string;
}

/** The in-game calendar maps to day numbers for biorhythm calculations. */
export const calendar: (CalendarMonth & { start: number; end: number })[] = [
  { name: "Deus", days: "1–24", start: 246, end: 269 },
  { name: "Tierra", days: "1–25", start: 270, end: 294 },
  { name: "Agua", days: "1–23", start: 295, end: 317 },
  { name: "Sombra", days: "1–24", start: 318, end: 341 },
  { name: "Branca", days: "1–25", start: 342, end: 365, },
  { name: "Flama", days: "1–24", start: 2, end: 25 },
  { name: "Vento", days: "1–24", start: 26, end: 49 },
  { name: "Ouro", days: "1–25", start: 50, end: 74 },
  { name: "Trueno", days: "1–24", start: 75, end: 98 },
  { name: "Trevas", days: "1–24", start: 99, end: 122 },
  { name: "Oceano", days: "1–25", start: 123, end: 147 },
  { name: "Preta", days: "1–24", start: 148, end: 171 },
  { name: "Gemeo", days: "1–24", start: 172, end: 195 },
  { name: "Fogo", days: "1–25", start: 196, end: 220 },
  { name: "Raio", days: "1–25", start: 221, end: 245 },
];

export const biorhythmBasics = [
  { term: "Period", meaning: "How many days the cycle takes to repeat." },
  { term: "Offset", meaning: "How far the cycle is shifted, usually 0–364, representing the character's birth date." },
  { term: "Altitude", meaning: "The average luck level. A high altitude keeps luck high even on bad days." },
  { term: "Amplitude", meaning: "How much luck swings. Low amplitude means mild highs and lows; high amplitude means extremes." },
];

export const biorhythmFacts = [
  "Biorhythm is a hidden sine wave tied to a hidden Luck stat that influences many random checks in battle.",
  "Fortune is the game's rough, visible hint about that hidden value. The 36 fortunes fall into nine groups of four states in a repeating cycle.",
  "Day number = (day of year + Offset) mod Period. The fortune state is derived from that value, then refined by Altitude and Amplitude.",
  "Luck is approximately floor(Altitude + Amplitude × sin(day × 360 / Period)), using degrees. The source guide notes a possible error of one or two points from rounding.",
  "Buried treasure uses Luck directly: 40 or less gives the low group, 41–60 the medium group, 61 or more the high group.",
  "Berserk adds 10 to the period. Broken Heart resets the period to 30. The order matters: Berserk then Broken Heart yields 30, Broken Heart then Berserk yields 40.",
  "Alphonse's period is 30, 45 or 90; amplitude is 5, 10 or 15; altitude roughly 43–51. His offset is set exactly by the chosen birthday, starting at 364 on Deus 1 and counting down to 0 on Raio 25.",
  "Due to an apparent game bug there is no day 1: Branca 25 is day 0 and Flama 1 is day 2. The biorhythm year effectively begins on Branca 25.",
];

export const fortuneGroups = [
  { altitude: "High", amplitude: "Low", fortunes: ["Vivacity", "Possibility", "Discontent", "Restlessness"] },
  { altitude: "High", amplitude: "Medium", fortunes: ["A clear mind", "Enrichment", "Endurance", "Misjudgement"] },
  { altitude: "High", amplitude: "High", fortunes: ["A strong will", "Luck", "Anxiousness", "Slump"] },
  { altitude: "Medium", amplitude: "Low", fortunes: ["Luck (II)", "Enthusiasm", "Clouded judgement", "Idleness"] },
  { altitude: "Medium", amplitude: "Medium", fortunes: ["Prosperity", "Stability", "Running Backwards", "Dissatisfaction"] },
  { altitude: "Medium", amplitude: "High", fortunes: ["Tranquility", "Confidence", "Hesitation", "Irritations"] },
  { altitude: "Low", amplitude: "Low", fortunes: ["Liveliness", "Focus", "Misunderstanding", "Absentmindedness"] },
  { altitude: "Low", amplitude: "Medium", fortunes: ["A warm heart", "Optimism", "Overconfidence", "Self-contempt"] },
  { altitude: "Low", amplitude: "High", fortunes: ["Enlightenment", "Coincidence", "Fatigue", "Sorry! ... Unlucky"] },
];

export const persuasionRules = [
  "The chance to persuade starts from a base percentage determined by the persuader's class and the target's class.",
  "Common bases are 50% and 80%; any pairing without a listed entry uses 5%.",
  "The lower the target's remaining HP, the closer the actual rate gets to the base value. Dropping it below one third of maximum HP is usually sufficient.",
  "The Arbitration emblem adds 30 to the base value, capped at 100.",
  "Male and female versions of the same class persuade equally well, but female-only classes have a wider spread of compatible targets.",
  "Save before attempting a persuasion so a failed attempt can be reversed.",
];

export const hiringRules = [
  "Every town stocks Soldiers plus one or two other classes; only one of the extras is shown in the shop at a time.",
  "Leave the town and return, or reload the save, to roll for the other class — roughly a 50% chance each time.",
  "Once a class appears you choose its name, starting element and starting level.",
  "Total cost = base price + (price per level × (level − 1)). For example, a level 5 Soldier costs 1,000 + 200 × 4 = 1,800 goth.",
  "Towns with monster classes: Urodela (Cerberus/Octopus/Fairy), Ostorea (Giant/Fairy/Hawkman), Sotavento (Dragon/Cockatrice/Mermaid), Solea (Dragon/Fairy), Scabellum (Hawkman/Octopus), Formido (Hawkman/Griffin/Dragon), Rana (Mermaid/Giant), Blete (Cerberus/Griffin), Belleza (Giant/Cockatrice).",
];

export const elements = [
  { name: "Fire", counters: "Water", note: "Fire spells burn grass and melt snow." },
  { name: "Water", counters: "Fire", note: "Water spells focus on ice, status recovery and sleep." },
  { name: "Wind", counters: "Earth", note: "Wind spells emphasise lightning, haste and teleportation." },
  { name: "Earth", counters: "Wind", note: "Earth spells crush, petrify and restrict movement." },
  { name: "Virtue", counters: "Bane", note: "Holy magic: healing, cleansing, resurrection and exorcism." },
  { name: "Bane", counters: "Virtue", note: "Unholy magic: draining, charming, necromancy and curses." },
];

export interface ControlGroup {
  context: string;
  bindings: { input: string; action: string }[];
}

export const controls: ControlGroup[] = [
  {
    context: "General",
    bindings: [
      { input: "D-Pad", action: "Select commands and items, position troops and move the cursor" },
      { input: "A", action: "Scroll through messages" },
      { input: "L", action: "Shortcut function on the field map" },
      { input: "R", action: "Open the Command Menu from any screen" },
      { input: "Start", action: "Suspend during battle; display a character's status" },
      { input: "Select", action: "Display Help messages" },
      { input: "Select + Start + A + B", action: "Soft reset" },
    ],
  },
  {
    context: "Field map / Organize",
    bindings: [
      { input: "L", action: "Switch to View Mode for the whole battlefield; press again to return" },
      { input: "R", action: "Open the Command Menu" },
      { input: "B", action: "Go back; in View Mode, show detailed enemy status" },
      { input: "L + A", action: "Shortcut A (configured in System > Option)" },
      { input: "L + B", action: "Shortcut B (configured in System > Option)" },
    ],
  },
  {
    context: "Command Menu (R)",
    bindings: [
      { input: "L", action: "View the Winning Condition" },
      { input: "R", action: "View the Losing Condition" },
      { input: "Start", action: "Change the displayed information in View List" },
      { input: "D-Pad Right", action: "Check equipped items while viewing the expendables list" },
    ],
  },
  {
    context: "Character commands",
    bindings: [
      { input: "Attack", action: "Strike an enemy with a weapon or bare hands" },
      { input: "Spell/Special", action: "Attack with a spell or special skill" },
      { input: "Item", action: "Use an expendable item" },
      { input: "Persuade", action: "Convince an adjacent enemy to switch sides" },
      { input: "Standby", action: "End the character's turn" },
    ],
  },
];

export const alignments = [
  { name: "Lawful", short: "L", note: "Orderly and sacred; required by Knights, Clerics, Priests, Valkyries and Angel Knights." },
  { name: "Neutral", short: "N", note: "Balanced; opens many classes including Wizards and Priests." },
  { name: "Chaotic", short: "C", note: "Self-directed and unholy; needed for Witches, Liches and Dragoons on some paths." },
];
