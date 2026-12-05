import type { Metadata } from "next";
import {
  tips, nameCodes, treasureGroups, fortuneQuestions, pointRewards,
  secretShop, specialItems, endings, itemSets, glyciniaSpots, fortunes,
} from "@/data/secrets";
import { PageHead, SectionHead } from "@/components/Ui";

export const metadata: Metadata = { title: "Secrets & Endings", description: "Tips, codes, treasure tables, fortune teller answers, item sets, Glycinia locations and every ending." };

export default function SecretsPage() {
  return (
    <>
      <PageHead
        eyebrow="The Campaign · IX"
        title="Secrets & Endings"
        description="The accumulated secrets of Knight of Lodis: tactical advice, name codes, treasure groups, fortune-teller answers, the secret shop, item sets and all six endings. Spoilers are spread throughout this page."
        sources={["both"]}
      />

      <section className="section">
        <SectionHead title="I. Field tips" count={tips.length} />
        <div className="card-grid">
          {tips.map((t, i) => (
            <article className="card" key={t.title}>
              <div className="card-sub">{String(i + 1).padStart(2, "0")}</div>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title="II. Name codes" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Version</th><th>Effect</th></tr></thead>
            <tbody>
              {nameCodes.map((c) => (
                <tr key={c.name + c.region}><td className="row-title">{c.name}</td><td>{c.region}</td><td>{c.effect}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="callout crimson"><strong>DEL.DATA / DEL_DATA erases every save.</strong> Use it only on a copy you are willing to lose.</div>
      </section>

      <section className="section">
        <SectionHead title="III. Buried treasure" />
        <p style={{ color: "var(--text-dim)" }}>
          Buried treasure draws from one of three lists depending on the spot, then from a quality
          group decided by hidden Luck: 40 or less is low, 41–60 medium, 61 or more high.
        </p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Group</th><th>High luck</th><th>Medium luck</th><th>Low luck</th></tr></thead>
            <tbody>
              {treasureGroups.map((g) => (
                <tr key={g.name}>
                  <td className="row-title">{g.name}</td>
                  <td>{g.high.join(" · ")}</td>
                  <td>{g.medium.join(" · ")}</td>
                  <td>{g.low.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="IV. Fortune teller" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Question</th><th>Answers and point values</th></tr></thead>
            <tbody>
              {fortuneQuestions.map((q) => (
                <tr key={q.asker}>
                  <td><strong>{q.asker}:</strong> {q.question}</td>
                  <td>{q.answers.map((a) => (
                    <span key={a.label} className="badge" style={{ margin: "2px 4px 2px 0" }}>
                      {a.label} ({a.points > 0 ? "+" : ""}{a.points}{a.alignment ? `, ${a.alignment.slice(0, 1)}` : ""})
                    </span>
                  ))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ height: 18 }} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Total points</th><th>Starting troops</th><th>Items</th><th>Stat bonuses</th></tr></thead>
            <tbody>
              {pointRewards.map((r) => (
                <tr key={r.range}>
                  <td className="row-title">{r.range}</td><td>{r.troops}</td><td>{r.items}</td><td>{r.stats}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="V. Secret shop" />
        <div className="callout"><strong>Unlock:</strong> {secretShop.unlock}</div>
        <div className="callout"><strong>Firecrest:</strong> {secretShop.firecrest}</div>
      </section>

      <section className="section">
        <SectionHead title="VI. Special items" count={specialItems.length} />
        <div className="card-grid">
          {specialItems.map((s) => (
            <article className="card" key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.how}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title="VII. Endings" count={endings.length} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Ending</th><th>Requirement</th><th>Note</th></tr></thead>
            <tbody>
              {endings.map((e) => (
                <tr key={e.id}>
                  <td className="row-title">{e.name}</td>
                  <td>{e.requirement}</td>
                  <td>{e.note ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: ".78rem", color: "var(--muted)" }}>
          The A+ condition beyond the standard A route is detailed in jquisenberry's GameFAQs A+ guide:
          under 25 hours, at least 50 kills for Alphonse, and no more than 10 party deaths.
        </p>
      </section>

      <section className="section">
        <SectionHead title="VIII. Fortunes" count={fortunes.length} />
        <div className="card-grid">
          {fortunes.map((f) => (
            <article className="card" key={f.name}>
              <h3>{f.name}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title="IX. Item sets" count={itemSets.length} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Set</th><th>Pieces</th><th>Effect</th></tr></thead>
            <tbody>
              {itemSets.map((s) => (
                <tr key={s.name}><td className="row-title">{s.name}</td><td>{s.pieces.join(" · ")}</td><td>{s.effect}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="X. Glycinia locations" count={glyciniaSpots.length} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Location</th><th>Chapter</th><th>Equipment she carries</th></tr></thead>
            <tbody>
              {glyciniaSpots.map((g) => (
                <tr key={g.location}><td className="row-title">{g.location}</td><td>{g.chapter}</td><td>{g.equipment}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
