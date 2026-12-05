import type { Metadata } from "next";
import { spells, spellElements } from "@/data/spells";
import { ListFilter } from "@/components/ListFilter";
import { PageHead, ElementTag } from "@/components/Ui";

export const metadata: Metadata = { title: "Spells", description: "Every spell in Tactics Ogre: The Knight of Lodis by element, cost, range and effect." };

export default function SpellsPage() {
  return (
    <>
      <PageHead
        eyebrow="The Codex · V"
        title="Spells"
        description="Six elements, each with a missile, an area attack, support magic, a global influence and a summon. Area of Effect usually grows with the caster's INT. Teleport and Time Flux are route exclusives."
        sources={["both"]}
      />
      <ListFilter scopeClass="spell-list" categories={[...spellElements]} />
      <div className="table-wrap spell-list">
        <table>
          <thead>
            <tr><th>Spell</th><th>Element</th><th>Type</th><th>MP</th><th>Range</th><th>AOE</th><th>Description</th></tr>
          </thead>
          <tbody>
            {spells.map((s) => (
              <tr
                key={s.id}
                data-filter-item
                data-category={s.element}
                data-search={`${s.name} ${s.element} ${s.type} ${s.description}`}
              >
                <td className="row-title">{s.name}</td>
                <td><ElementTag element={s.element} /></td>
                <td className="nowrap"><span className="badge">{s.type}</span></td>
                <td className="num">{s.mp}</td>
                <td className="num">{s.range ?? "—"}</td>
                <td className="num">{s.aoe ?? "—"}</td>
                <td>{s.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="callout crimson">
        <strong>Banned in Vs. Mode:</strong> Resurrection, Time Flux, Teleport, Fluid Magic and Necromancy
        cannot be used in player battles. Euphaire's Energy Transfer still works, which makes her valuable
        to magic-heavy teams.
      </div>
    </>
  );
}
