import type { Metadata } from "next";
import {
  tradingRules, bannedSpells, scoreChart, prizeTiers, prizePool,
  versusModes, teamNotes,
} from "@/data/multiplayer";
import { PageHead, SectionHead } from "@/components/Ui";

export const metadata: Metadata = { title: "Multiplayer", description: "Trading rules, Vs. Mode scoring, prize tiers and team building for Tactics Ogre: Knight of Lodis." };

export default function MultiplayerPage() {
  return (
    <>
      <PageHead
        eyebrow="The Campaign · X"
        title="Multiplayer"
        description="Link-cable trading and Vs. Mode. These rules come from the multiplayer section of tacticsogre.com, including the 2026 update on emblems earned in player battles."
        sources={["tacticsogre"]}
      />

      <section className="section">
        <SectionHead title="Trading" />
        <div className="callout"><strong>Tradable:</strong> {tradingRules.canTrade}</div>
        <div className="callout crimson"><strong>Duplication trick:</strong> {tradingRules.duplication}</div>
        <div className="table-wrap">
          <table>
            <tbody>
              <tr><td style={{ width: 200 }}><strong>Never tradable — equipment</strong></td><td>{tradingRules.cannotTradeEquipment.join(" · ")}</td></tr>
              <tr><td><strong>Never tradable — expendables</strong></td><td>{tradingRules.cannotTradeExpendables.join(" · ")}</td></tr>
              <tr><td><strong>Spells</strong></td><td>{tradingRules.note}</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="Vs. Mode" />
        <div className="card-grid">
          {versusModes.map((m) => (
            <article className="card" key={m.name}>
              <h3>{m.name}</h3>
              <p>{m.description}</p>
            </article>
          ))}
        </div>
        <div style={{ height: 20 }} />
        <div className="callout crimson"><strong>Banned spells:</strong> {bannedSpells.join(" · ")}. Equipment is unrestricted.</div>
      </section>

      <section className="section">
        <SectionHead title="Scoring" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Action</th><th>Points</th></tr></thead>
            <tbody>{scoreChart.map((s) => <tr key={s.action}><td>{s.action}</td><td className="num">{s.points}</td></tr>)}</tbody>
          </table>
        </div>
        <div style={{ height: 18 }} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Final score</th><th>Prizes awarded</th></tr></thead>
            <tbody>
              {prizeTiers.map((t) => (
                <tr key={t.score}><td className="row-title">{t.score}</td><td>{t.prizes.map((p, i) => <span key={`${p}-${i}`} className="badge" style={{ marginRight: 5 }}>{p}{i < t.prizes.length - 1 ? " ·" : ""}</span>)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="Prize pool" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Tier</th><th>Prizes</th></tr></thead>
            <tbody>
              {Object.entries(prizePool).map(([tier, list]) => (
                <tr key={tier}><td className="row-title">{tier}</td><td>{list.join(" · ")}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="Building a team" />
        <ul>{teamNotes.map((n) => <li key={n}>{n}</li>)}</ul>
      </section>
    </>
  );
}
