"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { allNavItems, navGroups } from "@/lib/nav";
import { searchIndex } from "@/data/search";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<"obsidian" | "parchment">("obsidian");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "parchment" ? "parchment" : "obsidian");
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "/" && !typing && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
    setQuery("");
    setActive(0);
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 12);
    const words = q.split(/\s+/);
    return searchIndex
      .filter((entry) => {
        const hay = [entry.title, entry.section, entry.excerpt, ...entry.tags].join(" ").toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 40);
  }, [query]);

  const toggleTheme = () => {
    const next = theme === "obsidian" ? "parchment" : "obsidian";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("kod-theme", next);
    } catch {
      /* storage may be unavailable */
    }
    setTheme(next);
  };

  const onPaletteKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      router.push(results[active].href);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header className="topbar">
        <Link href="/" className="brand" aria-label="The Ashen Codex home">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>
            <span className="brand-name">The Ashen Codex</span>
            <span className="brand-sub">Knight of Lodis field guide</span>
          </span>
        </Link>

        <nav className="topnav" aria-label="Primary">
          {allNavItems.slice(0, 8).map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="top-actions">
          <button
            type="button"
            className="icon-btn search-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Search the wiki"
          >
            <span aria-hidden="true">⌕</span>
            <span className="search-label">Search</span>
            <span className="kbd">/</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "obsidian" ? "parchment" : "obsidian"} theme`}
            title="Toggle theme"
          >
            <span aria-hidden="true">{theme === "obsidian" ? "☀" : "☾"}</span>
          </button>
          <button
            type="button"
            className="icon-btn mobile-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.title}>
              <p className="nav-title">{group.title}</p>
              {group.items.map((item) => (
                <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      )}

      {searchOpen && (
        <div className="overlay" onMouseDown={() => setSearchOpen(false)} role="presentation">
          <div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Search the wiki"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="palette-top">
              <span aria-hidden="true" style={{ color: "var(--gold)" }}>⌕</span>
              <input
                ref={inputRef}
                className="palette-input"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onPaletteKey}
                placeholder="Search characters, items, spells, battles…"
                aria-label="Search query"
              />
              <button className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="Close search">esc</button>
            </div>
            <div className="palette-results">
              {results.length === 0 ? (
                <p className="palette-empty">No entries match that search.</p>
              ) : (
                results.map((entry, i) => (
                  <Link
                    key={`${entry.href}-${entry.title}-${i}`}
                    href={entry.href}
                    className={`palette-item${i === active ? " active" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setSearchOpen(false)}
                  >
                    <span className="pi-top">
                      <span className="pi-title">{entry.title}</span>
                      <span className="pi-section">{entry.section}</span>
                    </span>
                    <span className="pi-excerpt">{entry.excerpt}</span>
                  </Link>
                ))
              )}
            </div>
            <div className="palette-foot">
              <span><span className="kbd">↑</span> <span className="kbd">↓</span> navigate</span>
              <span><span className="kbd">↵</span> open</span>
              <span><span className="kbd">esc</span> close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
