export interface NavItem {
  href: string;
  label: string;
  glyph: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    title: "The Codex",
    items: [
      { href: "/", label: "Overview", glyph: "I" },
      { href: "/characters", label: "Characters", glyph: "II" },
      { href: "/classes", label: "Classes", glyph: "III" },
      { href: "/items", label: "Items & Equipment", glyph: "IV" },
      { href: "/spells", label: "Spells", glyph: "V" },
      { href: "/emblems", label: "Emblems", glyph: "VI" },
    ],
  },
  {
    title: "The Campaign",
    items: [
      { href: "/atlas", label: "Battle Atlas", glyph: "VII" },
      { href: "/quests", label: "Quests", glyph: "VIII" },
      { href: "/secrets", label: "Secrets & Endings", glyph: "IX" },
      { href: "/multiplayer", label: "Multiplayer", glyph: "X" },
    ],
  },
  {
    title: "Appendices",
    items: [
      { href: "/mechanics", label: "Mechanics", glyph: "XI" },
      { href: "/sources", label: "Sources & Credits", glyph: "XII" },
      { href: "/bestiary", label: "Bestiary", glyph: "XIII" },
    ],
  },
];

export const allNavItems = navGroups.flatMap((g) => g.items);
