import type { Metadata } from "next";
import {
  calendar, biorhythmBasics, biorhythmFacts, fortuneGroups,
  persuasionRules, hiringRules, elements, alignments, controls,
} from "@/data/mechanics";
import { PageHead, SectionHead, ElementTag } from "@/components/Ui";
import type { Element } from "@/lib/types";

export const metadata: Metadata = { title: "Mechanics", description: "Biorhythm, luck, fortune, persuasion, hiring, elements and alignment in Tactics Ogre: Knight of Lodis." };

export default function MechanicsPage() {
  return (
    <>
      <PageHead
        eyebrow="Appendices · XI"
        title="Hidden Mechanics"
        description="The systems the game never explains: the biorhythm sine wave behind your fortune, the hidden Luck stat, persuasion probabilities, hiring costs and the elemental alignment cycle. The biorhythm model comes from Terence Fergusson's GameFAQs guide and is combined here with the visible tables on tacticsogre.com."
        sources={["both", "almars"]}
      />

      <section className="section">
        <SectionHead title="Biorhythm" />
        <div className="card-grid">
          {biorhythmBasics.map((b) => (
            <article className="card" key={b.term}>
              <div className="card-sub">Hidden stat</div>
              <h3>{b.term}</h3>
              <p>{b.meaning}</p>
            </article>
          ))}
        </div>
        <div style={{ height: 20 }} />
        <ul>{biorhythmFacts.map((f) => <li key={f}>{f}</li>)}</ul>
        <div className="callout">
          <strong>The visible hint.</strong> Your Fortune is a rough reading of hidden Luck. The 36
          fortunes form nine groups of four states; within a group the first and third indicate medium
          luck, the second high luck and the fourth poor luck.
        </div>
      </section>

      <section className="section">
        <SectionHead title="Fortune groups" count={fortuneGroups.length} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Altitude</th><th>Amplitude</th><th>Cycle of four fortunes</th></tr></thead>
            <tbody>
              {fortuneGroups.map((g) => (
                <tr key={`${g.altitude}-${g.amplitude}`}>
                  <td className="row-title">{g.altitude}</td>
                  <td>{g.amplitude}</td>
                  <td>{g.fortunes.join(" → ")} → repeat</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="In-game calendar" />
        <p style={{ color: "var(--text-dim)" }}>Fifteen months, each tied to a range of day numbers used by the biorhythm calculation.</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Month</th><th>Days</th><th>Day numbers</th></tr></thead>
            <tbody>
              {calendar.map((m) => (
                <tr key={m.name}><td className="row-title">{m.name}</td><td>{m.days}</td><td className="num">{m.start}–{m.end}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="Persuasion" />
        <ul>{persuasionRules.map((r) => <li key={r}>{r}</li>)}</ul>
      </section>

      <section className="section">
        <SectionHead title="Hiring" />
        <ul>{hiringRules.map((r) => <li key={r}>{r}</li>)}</ul>
      </section>

      <section className="section">
        <SectionHead title="Controls" />
        <p style={{ color: "var(--text-dim)" }}>
          Button reference from the dedicated controller list on Almar&apos;s Guides.
        </p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Context</th><th>Input</th><th>Action</th></tr></thead>
            <tbody>
              {controls.flatMap((group) => group.bindings.map((b, i) => (
                <tr key={`${group.context}-${b.input}`}>
                  {i === 0 ? <td rowSpan={group.bindings.length} className="row-title">{group.context}</td> : null}
                  <td className="num">{b.input}</td>
                  <td>{b.action}</td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="Elements" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Element</th><th>Counters</th><th>Character</th></tr></thead>
            <tbody>
              {elements.map((e) => (
                <tr key={e.name}><td><ElementTag element={e.name as Element} /></td><td>{e.counters}</td><td>{e.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <SectionHead title="Alignment" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Alignment</th><th>Code</th><th>Notes</th></tr></thead>
            <tbody>
              {alignments.map((a) => (
                <tr key={a.name}><td className="row-title">{a.name}</td><td className="num">{a.short}</td><td>{a.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
