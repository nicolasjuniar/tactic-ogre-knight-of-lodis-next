"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navGroups } from "@/lib/nav";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sidebar" aria-label="Wiki navigation">
      {navGroups.map((group) => (
        <div className="nav-group" key={group.title}>
          <p className="nav-title">{group.title}</p>
          {group.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="side-link"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              <span>{item.label}</span>
              <span className="side-icon" aria-hidden="true">{item.glyph}</span>
            </Link>
          ))}
        </div>
      ))}
      <div className="side-note">
        <strong>Two sources, one codex.</strong> Facts from tacticsogre.com are
        merged with details from community guides on GameFAQs. Every page shows
        which source supplied its data.
      </div>
    </aside>
  );
}
