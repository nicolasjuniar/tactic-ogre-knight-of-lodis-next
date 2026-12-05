import type { Metadata } from "next";
import { quests, questRules, prizePool } from "@/data/quests";
import { PageHead, SectionHead, SourceRow } from "@/components/Ui";

export const metadata: Metadata = { title: "Quests", description: "Quest unlocks, fees, reward tables and prize ranks in Tactics Ogre: Knight of Lodis." };

export default function QuestsPage() {
  return (
    <>
      <PageHead
        eyebrow="The Campaign · VIII"
        title="Quests"
        description="Post-game challenges with escalating entry fees and enemy levels. Finish fast for an A-rank prize; take too long and the mission ends with nothing. Clearing certain quests within a turn limit unlocks the next one."
        sources={["tacticsogre"]}
      />
      <div className="callout">
        <strong>Spell rewards.</strong> Earn 10,000 goth or more in one quest for Necromancy, beat Batraal
        Chronology for Lachesis, and beat Tundra Geology for Clotho.
      </div>
      <SectionHead title="How quests work" />
      <ul>{questRules.map((r) => <li key={r}>{r}</li>)}</ul>

      <section className="section">
        <SectionHead title="The five quests" />
        <div className="card-grid">
          {quests.map((q, idx) => (
            <article className="card" key={q.id}>
              <div className="card-sub">Quest {idx + 1}</div>
              <h3>{q.name}</h3>
              <p>{q.note}</p>
              <div className="stat-list" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                <div className="stat-cell"><span>Fee</span><strong>{q.fee.toLocaleString()}</strong></div>
                <div className="stat-cell"><span>Enemy lv.</span><strong>{q.enemyLevel}</strong></div>
                <div className="stat-cell"><span>Boss</span><strong style={{ fontSize: ".8rem" }}>{q.boss}</strong></div>
              </div>
              <div className="card-foot"><strong style={{ color: "var(--gold)" }}>Unlocks:</strong> {q.unlock}</div>
              {q.spell && <div style={{ marginTop: 10 }}><span className="badge gold">Spell: {q.spell}</span></div>}
              <div style={{ marginTop: 12 }}><SourceRow sources={q.sources} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title="Leader rewards by turn count" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Quest</th><th>Turns</th><th>Goth</th><th>Prize rank</th></tr></thead>
            <tbody>
              {quests.flatMap((q) => q.leaderRewards.map((r, i) => (
                <tr key={`${q.id}-${i}`}>
                  {i === 0 ? <td rowSpan={q.leaderRewards.length} className="row-title">{q.name}</td> : null}
                  <td className="num">{r.turns}</td>
                  <td className="num">{r.goth.toLocaleString()}</td>
                  <td><span className={`badge ${r.rank === "A" ? "gold" : ""}`}>{r.rank}</span></td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: ".78rem", color: "var(--muted)" }}>
          Shown for “Kill the leader”. “Kill all enemies” awards three prizes instead of one and uses
          its own turn table.
        </p>
      </section>

      <section className="section">
        <SectionHead title="Prize pool by rank" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Rank</th><th>Possible prizes</th></tr></thead>
            <tbody>
              {prizePool.map((p) => (
                <tr key={p.rank}>
                  <td><span className={`badge ${p.rank === "A" ? "gold" : ""}`}>{p.rank}</span></td>
                  <td>{p.prizes.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
