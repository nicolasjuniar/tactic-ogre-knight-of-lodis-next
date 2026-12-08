import Link from "next/link";
import { characters } from "@/data/characters";
import { classes } from "@/data/classes";
import { items } from "@/data/items";
import { spells } from "@/data/spells";
import { emblems } from "@/data/emblems";
import { battles } from "@/data/battles";
import { sources, gameMeta } from "@/data/sources";
import { enemyCount } from "@/data/bestiary";
import { Sigil, SectionHead } from "@/components/Ui";

export default function HomePage() {
  const quick = [
    { href: "/characters", num: String(characters.length).padStart(2, "0"), title: "Characters", text: "Companions, rivals and the people behind the rebellion." },
    { href: "/classes", num: String(classes.length).padStart(2, "0"), title: "Classes", text: "Requirements, stat growth, abilities and ratings." },
    { href: "/items", num: String(items.length).padStart(2, "0"), title: "Items", text: "Weapons, armour, accessories and curatives." },
    { href: "/spells", num: String(spells.length).padStart(2, "0"), title: "Spells", text: "Six elements and every attack, support and summon." },
    { href: "/emblems", num: String(emblems.length).padStart(2, "0"), title: "Emblems", text: "How to earn each one and what it changes." },
    { href: "/atlas", num: String(battles.length).padStart(2, "0"), title: "Battle Atlas", text: "Every story battle, both routes, and war trophies." },
    { href: "/bestiary", num: String(enemyCount).padStart(2, "0"), title: "Bestiary", text: "ROM-derived enemy roster with levels and attributes." },
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-inner hero-grid">
          <div>
            <span className="eyebrow">Unofficial field guide · GBA · 2002</span>
            <h1 className="hero-title">
              The Ashen <em>Codex</em>
            </h1>
            <p className="lead">
              A single reference for <strong>{gameMeta.title}</strong>, built by merging the
              long-running tacticsogre.com fan site with the community guides on GameFAQs.
              Where one source stops, the other picks up.
            </p>
            <div className="hero-actions">
              <Link href="/atlas" className="btn">Open the battle atlas <span aria-hidden="true">↗</span></Link>
              <Link href="/sources" className="btn ghost">How this was compiled</Link>
            </div>
          </div>
          <div>
            <Sigil />
            <div className="hero-stats">
              <div className="hero-stat"><strong>{characters.length}</strong><span>Characters</span></div>
              <div className="hero-stat"><strong>{classes.length}</strong><span>Classes</span></div>
              <div className="hero-stat"><strong>{items.length}</strong><span>Items</span></div>
              <div className="hero-stat"><strong>{spells.length}</strong><span>Spells</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead title="Browse the codex" />
        <div className="quick-grid">
          {quick.map((q) => (
            <Link className="quick-card" href={q.href} key={q.href}>
              <span className="qc-num">{q.num}</span>
              <h3>{q.title}</h3>
              <p>{q.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title="Three sources, one reference" />
        <div className="card-grid">
          {sources.map((s) => (
            <article className="source-card" key={s.id}>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <ul>{s.usedFor.slice(0, 5).map((u) => <li key={u}>{u}</li>)}</ul>
              <p className="credit">{s.credit}</p>
              <a href={s.url} target="_blank" rel="noreferrer noopener">Visit source ↗</a>
            </article>
          ))}
        </div>
        <div className="callout">
          <strong>How the merge works.</strong> The fan site supplies the broad reference tables —
          classes, item stats, emblems, quests and secrets. GameFAQs guides fill in the gaps:
          hidden biorhythm maths, shop prices, character attributes, war trophies and A+ conditions.
          Almar's Guides adds ROM-derived enemy data, movement values and controls, and acts as an
          independent accuracy check. Where sources disagree, the wiki shows both readings.
        </div>
      </section>

      <section className="section">
        <SectionHead title="Start here" />
        <div className="card-grid">
          <article className="card">
            <div className="card-sub">Mechanics</div>
            <h3>Biorhythm &amp; luck</h3>
            <p>The hidden sine wave that decides your fortune, treasure groups and a surprising amount of random behaviour.</p>
            <Link href="/mechanics" className="badge gold">Read the mechanics →</Link>
          </article>
          <article className="card">
            <div className="card-sub">Secrets</div>
            <h3>Endings</h3>
            <p>Six outcomes, from A+ through the Game Over ending, and exactly what the game checks before awarding them.</p>
            <Link href="/secrets" className="badge gold">See the endings →</Link>
          </article>
          <article className="card">
            <div className="card-sub">Campaign</div>
            <h3>Route A vs Route B</h3>
            <p>Cape Urodela splits the story. One path grants Teleport, the other Time Flux — and each has its own recruits.</p>
            <Link href="/atlas" className="badge gold">Compare routes →</Link>
          </article>
        </div>
      </section>
    </>
  );
}
