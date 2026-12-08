import type { Metadata } from "next";
import Link from "next/link";
import { sources, gameMeta } from "@/data/sources";
import { PageHead, SectionHead } from "@/components/Ui";

export const metadata: Metadata = { title: "Sources & Credits", description: "Where the data in The Ashen Codex comes from, how it was merged, and license information." };

export default function SourcesPage() {
  return (
    <>
      <PageHead
        eyebrow="Appendices · XII"
        title="Sources & Credits"
        description="This wiki is an independent fan project. It does not copy either reference site wholesale; it records game facts from both, writes its own summaries, and credits every contributor whose research is represented here."
        sources={["both"]}
      />

      <section className="section">
        <SectionHead title="Reference sites" />
        <div className="card-grid">
          {sources.map((s) => (
            <article className="card" key={s.id}>
              <div className="card-sub">Primary source</div>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <div style={{ margin: "12px 0" }}>
                {s.usedFor.map((u) => <span className="badge" key={u} style={{ margin: "2px 4px 2px 0" }}>{u}</span>)}
              </div>
              <div className="card-foot"><strong style={{ color: "var(--gold)" }}>Credit:</strong> {s.credit}</div>
              <div style={{ marginTop: 12 }}><a href={s.url} target="_blank" rel="noreferrer noopener" className="badge gold">Open source site ↗</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title="Individual guide authors" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Guide</th><th>Author</th><th>Used for</th></tr></thead>
            <tbody>
              <tr><td>Biorhythm Mechanics FAQ</td><td>Terence Fergusson</td><td>Biorhythm model, calendar, Luck thresholds, emblem effects</td></tr>
              <tr><td>Shop List</td><td>Shotgunnova</td><td>Shop inventories, prices and availability windows</td></tr>
              <tr><td>Guide and Walkthrough / Equipment Guide</td><td>Shotgunnova</td><td>Walkthrough cross-check and game trivia</td></tr>
              <tr><td>Special Characters FAQ</td><td>Mibel83</td><td>Element, alignment, birthday and recruitment details</td></tr>
              <tr><td>War Trophy List</td><td>X_ProwL</td><td>Per-battle trophy drops and goth payouts</td></tr>
              <tr><td>A+ Ending Guide</td><td>jquisenberry</td><td>Exact A+ requirements</td></tr>
              <tr><td>Base Stats Guide</td><td>Salasar_Elerita</td><td>Cross-check of character growth observations</td></tr>
              <tr><td>Almar's Guides — Knight of Lodis data lists</td><td>Almar's Guides</td><td>ROM-derived enemy bestiary, class movement values, controller reference, growth cross-check</td></tr>
              <tr><td>tacticsogre.com reference pages</td><td>Landon and contributors</td><td>Classes, items, spells, emblems, quests, secrets, characters, multiplayer</td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 12, fontSize: ".8rem", color: "var(--muted)" }}>
          Guide text is © the respective authors and is not reproduced in this project. Only factual
          game data is recorded, and it is paraphrased into original wording.
        </p>
      </section>

      <section className="section">
        <SectionHead title="How the data was merged" />
        <ol>
          <li>Reference tables were read from the Knight of Lodis section of tacticsogre.com: classes, items, spells, emblems, quests, secrets, characters and multiplayer.</li>
          <li>The GameFAQs guide index was consulted through the Internet Archive because the live site blocks automated access.</li>
          <li>Individual guides were read for facts absent from the fan site: biorhythm maths, shop data, character attributes, war trophies and A+ conditions.</li>
          <li>A third dedicated source, Almar's Guides, was added for ROM-derived enemy data, class movement values and controller bindings. Its class growth numbers match the fan-site guide for 29 of 31 comparable classes, and its named bosses match the GameFAQs trophy guide.</li>
          <li>Overlapping facts were cross-checked. Where sources disagree, the page notes it — for example battle numbering between the trophy guide and the map index, and four character element/alignment values between the character guide and the ROM list.</li>
          <li>Everything was rewritten as original summaries and structured data, with per-page source badges.</li>
        </ol>
      </section>

      <section className="section">
        <SectionHead title="Game & legal notice" />
        <div className="table-wrap">
          <table>
            <tbody>
              <tr><td style={{ width: 190 }}><strong>Title</strong></td><td>{gameMeta.title}</td></tr>
              <tr><td><strong>Japanese title</strong></td><td>{gameMeta.jpTitle}</td></tr>
              <tr><td><strong>Platform</strong></td><td>{gameMeta.platform}</td></tr>
              <tr><td><strong>Developer</strong></td><td>{gameMeta.developer}</td></tr>
              <tr><td><strong>Publisher</strong></td><td>{gameMeta.publisher}</td></tr>
              <tr><td><strong>Release</strong></td><td>{gameMeta.released}</td></tr>
              <tr><td><strong>Genre</strong></td><td>{gameMeta.genre}</td></tr>
              <tr><td><strong>Franchise</strong></td><td>{gameMeta.franchise}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="callout crimson">
          <strong>Not affiliated.</strong> Tactics Ogre and Ogre Battle are trademarks of their
          respective owners. Game Boy Advance is a trademark of Nintendo. This is an unofficial,
          non-commercial fan reference. The site code is open source under the MIT License; the
          third-party reference material remains the property of its authors.
        </div>
        <p style={{ marginTop: 16 }}>
          <Link href="/" className="badge gold">← Back to the codex</Link>
        </p>
      </section>
    </>
  );
}
