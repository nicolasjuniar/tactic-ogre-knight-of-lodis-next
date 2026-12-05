import type { Metadata } from "next";
import { emblems, trainableCount } from "@/data/emblems";
import { ListFilter } from "@/components/ListFilter";
import { PageHead } from "@/components/Ui";

export const metadata: Metadata = { title: "Emblems", description: "Every emblem in Tactics Ogre: Knight of Lodis, how to earn it and what it does." };

export default function EmblemsPage() {
  return (
    <>
      <PageHead
        eyebrow="The Codex · VI"
        title="Emblems"
        description="Emblems are earned through specific actions and permanently change a character's options or stats. Many can be earned in training; only the class-unlocking ones need real battles."
        sources={["tacticsogre"]}
      />
      <div className="callout">
        <strong>{trainableCount} of {emblems.length}</strong> emblems can be earned in training mode.
        Class-unlocking emblems are the key early targets: Knight's Certificate, Heavenly Spirit,
        Lancer, Philosopher's Stone, Book of Initiation and Vixen's Whisper.
      </div>
      <ListFilter scopeClass="emblem-list" categories={["Trainable", "Battle"]} />
      <div className="table-wrap emblem-list">
        <table>
          <thead>
            <tr><th>Emblem</th><th>Requirement</th><th>Effect</th><th>Training</th></tr>
          </thead>
          <tbody>
            {emblems.map((e) => (
              <tr
                key={e.id}
                data-filter-item
                data-category={e.trainable ? "Trainable" : "Battle"}
                data-search={`${e.name} ${e.requirement} ${e.effect} ${e.note ?? ""}`}
              >
                <td className="row-title">{e.name}</td>
                <td>{e.requirement}</td>
                <td>{e.effect}{e.note && <> <span style={{ color: "var(--muted)" }}>({e.note})</span></>}</td>
                <td>{e.trainable ? <span className="badge gold">Yes</span> : <span className="badge muted">Battle only</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 14, fontSize: ".78rem", color: "var(--muted)" }}>
        Biorhythm-related effects on Berserk, Broken Heart, Lucky Soldier, Mark of Valor and Veteran Soldier
        are cross-referenced with the GameFAQs biorhythm mechanics guide.
      </p>
    </>
  );
}
