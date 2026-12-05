import type { Metadata } from "next";
import { battles, battleNotes } from "@/data/battles";
import { ListFilter } from "@/components/ListFilter";
import { PageHead, SectionHead } from "@/components/Ui";

export const metadata: Metadata = { title: "Battle Atlas", description: "Every story battle in Tactics Ogre: Knight of Lodis, with goth payouts and war trophies for both routes." };

export default function AtlasPage() {
  return (
    <>
      <PageHead
        eyebrow="The Campaign · VII"
        title="Battle Atlas"
        description="A consolidated list of the story battles. The shared opening leads into two branches at Cape Urodela; each branch revisits familiar locations with different enemies and rewards. Payouts and war trophies come from the GameFAQs trophy guide, cross-checked against the tacticsogre.com walkthrough index."
        sources={["both"]}
      />
      <div className="callout">
        <strong>On numbering:</strong> the trophy guide numbers battles 1–31 per route, while the
        GameFAQs map index numbers a few stages differently. Treat these numbers as identifiers,
        not as a timeline.
      </div>
      <ListFilter scopeClass="atlas-list" categories={["Shared", "A", "B"]} />
      <div className="table-wrap atlas-list">
        <table>
          <thead>
            <tr><th>#</th><th>Location</th><th>Route</th><th>Ch.</th><th>Goth</th><th>Notable war trophies</th></tr>
          </thead>
          <tbody>
            {battles.map((b) => (
              <tr
                key={b.id}
                data-filter-item
                data-category={b.route}
                data-search={`${b.number} ${b.location} ${b.route} ${b.goth} ${b.trophies.join(" ")} ${b.note ?? ""}`}
              >
                <td className="row-title">{b.number}</td>
                <td className="row-title" style={{ whiteSpace: "normal" }}>{b.location}</td>
                <td>
                  <span className={`badge ${b.route === "A" ? "gold" : b.route === "B" ? "crimson" : "muted"}`}>
                    {b.route === "Shared" ? "Shared" : `Route ${b.route}`}
                  </span>
                </td>
                <td className="num">{b.chapter ?? "—"}</td>
                <td className="num">{b.goth.toLocaleString()}</td>
                <td>
                  {b.trophies.length ? b.trophies.join(" · ") : <span style={{ color: "var(--muted)" }}>No tracked trophy drops</span>}
                  {b.note && <div style={{ color: "var(--gold)", fontSize: ".78rem", marginTop: 4 }}>{b.note}</div>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="section">
        <SectionHead title="Field notes" />
        <ul>
          {battleNotes.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </section>
    </>
  );
}
