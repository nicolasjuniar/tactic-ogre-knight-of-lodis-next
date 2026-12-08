import type { Metadata } from "next";
import { classes, classCategories } from "@/data/classes";
import { classMovement } from "@/data/bestiary";
import { ListFilter } from "@/components/ListFilter";
import { PageHead, SourceRow, Stars } from "@/components/Ui";

export const metadata: Metadata = { title: "Classes", description: "Class requirements, stat growth, abilities and ratings for Tactics Ogre: Knight of Lodis." };

export default function ClassesPage() {
  return (
    <>
      <PageHead
        eyebrow="The Codex · III"
        title="Classes"
        description="Every class in the game, grouped by origin. Growth numbers are the per-level gains used by the game with a variance of ±1; ROM-derived movement values are listed where available. The star rating is an editorial judgement from the fan-site class guide, not a game value."
        sources={["tacticsogre", "almars"]}
      />
      <div className="callout">
        <strong>Transmigration</strong> happens when a character dies in battle while meeting all the
        class requirements. It is not guaranteed — save and retry if you are aiming for a specific Angel Knight or Lich.
      </div>
      <ListFilter scopeClass="class-list" categories={[...classCategories]} />
      <div className="table-wrap class-list">
        <table>
          <thead>
            <tr>
              <th>Class</th><th>Group</th><th>Requirement</th><th>Best weapon</th>
              <th>Special ability</th><th>Move</th><th>Growth HP/MP/STR/INT/AGI</th><th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((c) => (
              <tr
                key={c.id}
                data-filter-item
                data-category={c.category}
                data-search={`${c.name} ${c.category} ${c.requirement} ${c.bestWeapon} ${c.ability} ${c.note} ${classMovement[c.name] ?? ""}`}
              >
                <td className="row-title">{c.name}<div style={{ fontSize: ".76rem", color: "var(--muted)", whiteSpace: "normal", maxWidth: "320px" }}>{c.note}</div></td>
                <td className="nowrap"><span className="badge">{c.category}</span></td>
                <td>{c.requirement}</td>
                <td>{c.bestWeapon}</td>
                <td>{c.ability}</td>
                <td className="num">{classMovement[c.name] ?? "—"}</td>
                <td className="num">{c.growth.hp} / {c.growth.mp} / {c.growth.str} / {c.growth.int} / {c.growth.agi}</td>
                <td className="nowrap"><Stars rating={c.rating} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 14, fontSize: ".78rem", color: "var(--muted)" }}>
        Source per row: the class guide on tacticsogre.com. Movement values and a growth cross-check
        come from the ROM-derived class list on Almar's Guides — 29 of 31 comparable classes match
        exactly. Knight's Certificate training and Angel Knight transmigration notes come from GameFAQs.
      </p>
    </>
  );
}
