import type { SearchEntry } from "@/lib/types";
import { characters } from "./characters";
import { classes } from "./classes";
import { items } from "./items";
import { spells } from "./spells";
import { emblems } from "./emblems";
import { quests } from "./quests";
import { endings, itemSets, specialItems, tips } from "./secrets";
import { battles } from "./battles";
import { biorhythmBasics, elements, controls } from "./mechanics";
import { enemies } from "./bestiary";

export const searchIndex: SearchEntry[] = [
  ...characters.map((c) => ({
    title: c.name,
    href: "/characters",
    section: "Characters",
    excerpt: `${c.class} · ${c.element} · ${c.alignment}. ${c.summary.slice(0, 120)}…`,
    tags: [c.epithet, c.class, c.element, c.alignment, c.born ?? ""].filter(Boolean),
  })),
  ...classes.map((c) => ({
    title: c.name,
    href: "/classes",
    section: "Classes",
    excerpt: `${c.category} · ${c.requirement}. ${c.note.slice(0, 120)}…`,
    tags: [c.category, c.bestWeapon, ...c.element],
  })),
  ...items.map((i) => ({
    title: i.name,
    href: "/items",
    section: "Items",
    excerpt: `${i.category}${i.power ? ` · Power ${i.power}` : ""}. ${i.effect.slice(0, 120)}…`,
    tags: [i.category, i.element ?? ""],
  })),
  ...spells.map((s) => ({
    title: s.name,
    href: "/spells",
    section: "Spells",
    excerpt: `${s.element} · ${s.type} · ${s.mp} MP. ${s.description.slice(0, 120)}…`,
    tags: [s.element, s.type],
  })),
  ...emblems.map((e) => ({
    title: e.name,
    href: "/emblems",
    section: "Emblems",
    excerpt: `${e.requirement}. ${e.effect.slice(0, 120)}…`,
    tags: [e.trainable ? "Trainable" : "Battle"],
  })),
  ...quests.map((q) => ({
    title: q.name,
    href: "/quests",
    section: "Quests",
    excerpt: `${q.unlock}. Fee ${q.fee.toLocaleString()} goth · Level ${q.enemyLevel} enemies.`,
    tags: [q.boss, q.spell ?? ""].filter(Boolean),
  })),
  ...endings.map((e) => ({
    title: e.name,
    href: "/secrets",
    section: "Endings",
    excerpt: e.requirement,
    tags: ["Ending"],
  })),
  ...itemSets.map((s) => ({
    title: s.name,
    href: "/secrets",
    section: "Item Sets",
    excerpt: `${s.pieces.join(", ")} — ${s.effect}`,
    tags: s.pieces,
  })),
  ...specialItems.map((s) => ({
    title: s.name,
    href: "/secrets",
    section: "Special Items",
    excerpt: s.how,
    tags: ["Secret"],
  })),
  ...tips.map((t) => ({
    title: t.title,
    href: "/secrets",
    section: "Tips",
    excerpt: t.body.slice(0, 140),
    tags: ["Tip"],
  })),
  ...battles.map((b) => ({
    title: `Battle ${b.number} — ${b.location}`,
    href: "/atlas",
    section: "Battle Atlas",
    excerpt: `Route ${b.route} · ${b.goth.toLocaleString()} goth · ${b.trophies.slice(0, 4).join(", ")}`,
    tags: [b.route, ...b.trophies],
  })),
  ...elements.map((e) => ({
    title: `${e.name} element`,
    href: "/mechanics",
    section: "Mechanics",
    excerpt: `Counters ${e.counters}. ${e.note}`,
    tags: ["Element", e.counters],
  })),
  ...biorhythmBasics.map((b) => ({
    title: `Biorhythm: ${b.term}`,
    href: "/mechanics",
    section: "Mechanics",
    excerpt: b.meaning,
    tags: ["Biorhythm"],
  })),
  ...enemies.map((e) => ({
    title: e.name,
    href: "/bestiary",
    section: "Bestiary",
    excerpt: `${e.classes.join(" / ")} · Level ${e.minLevel === e.maxLevel ? e.minLevel : `${e.minLevel}–${e.maxLevel}`} · ${e.elements.join(", ")}`,
    tags: ["Enemy", ...e.classes, ...e.elements],
  })),
  ...controls.map((g) => ({
    title: `Controls: ${g.context}`,
    href: "/mechanics",
    section: "Mechanics",
    excerpt: g.bindings.map((b) => `${b.input} — ${b.action}`).join(". "),
    tags: ["Controls", "Buttons"],
  })),
  { title: "Sources & Credits", href: "/sources", section: "About", excerpt: "Where the data comes from and how to use this project.", tags: ["Open source"] },
];
