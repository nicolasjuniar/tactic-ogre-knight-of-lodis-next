import Link from "next/link";
import { sources } from "@/data/sources";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>The Ashen Codex</strong>
          <p>
            An independent, open-source fan reference for <em>Tactics Ogre: The Knight of Lodis</em>.
            Not affiliated with, endorsed by, or sponsored by Nintendo, Quest or Atlus.
          </p>
        </div>
        <div>
          <strong>Reference material</strong>
          <p>
            {sources.map((s, i) => (
              <span key={s.id}>
                {i > 0 && " · "}
                <a href={s.url} target="_blank" rel="noreferrer noopener">{s.name}</a>
              </span>
            ))}
            <br />
            <Link href="/sources">Full sources &amp; credits</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
