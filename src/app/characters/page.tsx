import type { Metadata } from "next";
import { characters } from "@/data/characters";
import { ListFilter } from "@/components/ListFilter";
import { ElementTag, PageHead, SourceRow, StatList } from "@/components/Ui";

export const metadata: Metadata = { title: "Characters", description: "Recruitable characters, story figures and bosses in Tactics Ogre: The Knight of Lodis." };

export default function CharactersPage() {
  return (
    <>
      <PageHead
        eyebrow="The Codex · I"
        title="Characters"
        description="Who joins Alphonse, who opposes him, and what each one brings. Elements, alignments and recruitment details come from the GameFAQs special-character guide; profiles and growth figures come from tacticsogre.com. Entries marked with a seal contain story spoilers."
        sources={["both"]}
      />
      <ListFilter
        scopeClass="char-list"
        categories={["Fire", "Wind", "Earth", "Water", "Virtue", "Bane", "Any"]}
      />
      <div className="card-grid char-list">
        {characters.map((c) => (
          <article
            className="card"
            key={c.id}
            data-filter-item
            data-category={c.element}
            data-search={`${c.name} ${c.epithet} ${c.class} ${c.element} ${c.alignment} ${c.join} ${c.summary}`}
          >
            <div className="card-sub">{c.epithet}</div>
            <h3>{c.name}{c.spoiler && <span className="badge crimson" style={{ marginLeft: 8 }}>Spoiler</span>}</h3>
            <div className="source-row" style={{ marginBottom: 12 }}>
              <ElementTag element={c.element} />
              <span className="badge">{c.alignment}</span>
              <SourceRow sources={c.sources} label="" />
            </div>
            <p>{c.summary}</p>
            {c.growth && <StatList stats={c.growth} />}
            <div className="card-foot">
              <strong style={{ color: "var(--gold)" }}>Class:</strong> {c.class}
              <br />
              <strong style={{ color: "var(--gold)" }}>Joins:</strong> {c.join}
              {c.born && <> · <strong style={{ color: "var(--gold)" }}>Born:</strong> {c.born}</>}
            </div>
            {c.tip && <div className="callout" style={{ marginBottom: 0, marginTop: 12, fontSize: ".8rem" }}><strong>Field note:</strong> {c.tip}</div>}
          </article>
        ))}
      </div>
    </>
  );
}
