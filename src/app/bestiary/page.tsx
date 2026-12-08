import type { Metadata } from "next";
import { enemies, enemyCount, enemyVariantCount, attributeConflicts } from "@/data/bestiary";
import { ListFilter } from "@/components/ListFilter";
import { PageHead, SectionHead } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Bestiary",
  description: "ROM-derived enemy roster for Tactics Ogre: The Knight of Lodis — classes, levels, elements, alignments and genders.",
};

const elementFilters = ["Fire", "Wind", "Earth", "Water", "Virtue", "Bane", "None"];

export default function BestiaryPage() {
  return (
    <>
      <PageHead
        eyebrow="Appendices · XIII"
        title="Bestiary"
        description="Enemy data extracted directly from the game ROM by Almar's Guides, with attributes verified against other sources. Multiple ROM entries with the same name are collapsed into one row; the level range and attribute lists cover every variant."
        sources={["almars"]}
      />
      <div className="callout">
        <strong>Reliability check.</strong> The named bosses here — Mullin, Cressida, Grimal, Sitri,
        Damiel, Karcist and others — match the enemy names in the GameFAQs war trophy guide. Class
        growth values in the ROM-derived class list also match the tacticsogre.com guide for 29 of
        31 comparable classes. {enemyVariantCount.toLocaleString()} ROM entries are grouped into{" "}
        {enemyCount} named rows.
      </div>
      <div className="callout crimson">
        <strong>Where sources disagree.</strong> Four named characters have different element or
        alignment values in the GameFAQs character guide and the ROM list. Both readings are shown
        below; neither is hidden. Alignment and element can also change during play through items
        and story choices.
      </div>
      <div className="table-wrap" style={{ marginBottom: 22 }}>
        <table>
          <thead><tr><th>Character</th><th>Attribute</th><th>GameFAQs guide</th><th>ROM-derived list</th></tr></thead>
          <tbody>
            {attributeConflicts.map((c) => (
              <tr key={`${c.name}-${c.attribute}`}>
                <td className="row-title">{c.name}</td>
                <td>{c.attribute}</td>
                <td>{c.gamefaqs}</td>
                <td>{c.almars}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ListFilter scopeClass="bestiary-list" categories={elementFilters} />
      <div className="table-wrap bestiary-list">
        <table>
          <thead>
            <tr><th>Name</th><th>Class</th><th>Level</th><th>Elements</th><th>Alignment</th><th>Gender</th><th>ROM entries</th></tr>
          </thead>
          <tbody>
            {enemies.map((e) => (
              <tr
                key={e.name}
                data-filter-item
                data-category={e.elements[0] ?? "None"}
                data-search={`${e.name} ${e.classes.join(" ")} ${e.elements.join(" ")} ${e.alignments.join(" ")}`}
              >
                <td className="row-title">{e.name}</td>
                <td>{e.classes.join(" · ")}</td>
                <td className="num">{e.minLevel === e.maxLevel ? e.minLevel : `${e.minLevel}–${e.maxLevel}`}</td>
                <td>{e.elements.join(" · ")}</td>
                <td>{e.alignments.join(" · ")}</td>
                <td>{e.genders.join(" · ")}</td>
                <td className="num">{e.variants}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="section">
        <SectionHead title="Source" />
        <p style={{ color: "var(--text-dim)" }}>
          All rows come from the dedicated Knight of Lodis data lists on{" "}
          <a href="https://www.almarsguides.com/retro/walkthroughs/gba/games/tacticsogretheknightoflodis/" target="_blank" rel="noreferrer noopener">
            Almar&apos;s Guides
          </a>
          . The author states the lists were mined from the ROM and cross-checked online. Values
          here are recorded as game facts; the wording of the source pages is not reproduced.
        </p>
      </section>
    </>
  );
}
