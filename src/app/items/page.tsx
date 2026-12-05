import type { Metadata } from "next";
import { items, itemCategories } from "@/data/items";
import { ListFilter } from "@/components/ListFilter";
import { PageHead, ElementTag } from "@/components/Ui";

export const metadata: Metadata = { title: "Items & Equipment", description: "Weapons, armour, accessories and consumables in Tactics Ogre: The Knight of Lodis." };

export default function ItemsPage() {
  return (
    <>
      <PageHead
        eyebrow="The Codex · IV"
        title="Items & Equipment"
        description="The full catalogue of expendables, weapons, armour and accessories. Power and defence values are base values before elemental and class bonuses. Shop availability and prices are cross-referenced with Shotgunnova's GameFAQs shop guide."
        sources={["both"]}
      />
      <ListFilter scopeClass="item-list" categories={itemCategories} />
      <div className="table-wrap item-list">
        <table>
          <thead>
            <tr><th>Name</th><th>Category</th><th>Element</th><th>Power / Range</th><th>Defence</th><th>Effect</th></tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr
                key={i.id}
                data-filter-item
                data-category={i.category}
                data-search={`${i.name} ${i.category} ${i.element ?? ""} ${i.effect}`}
              >
                <td className="row-title">{i.name}</td>
                <td className="nowrap"><span className="badge">{i.category}</span></td>
                <td>{i.element ? <ElementTag element={i.element} /> : <span className="badge muted">—</span>}</td>
                <td className="num">
                  {i.power !== undefined ? `PWR ${i.power}` : "—"}
                  {i.range !== undefined && <> · RNG {i.range}</>}
                </td>
                <td className="num">
                  {i.physDef !== undefined ? `PHY ${i.physDef}` : "—"}
                  {i.spellDef !== undefined && <> / SPL {i.spellDef}</>}
                </td>
                <td>{i.effect}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="callout">
        <strong>Set bonuses.</strong> Four matched sets grant special effects: Enchanted Hunting Wares
        (+2.0 movement), Dragon Set (elemental breath), Divine Armaments (Bane immunity) and the Candy Set
        (10% HP recovery per turn). See <a href="/secrets">Secrets &amp; Endings</a> for the full piece lists.
      </div>
    </>
  );
}
