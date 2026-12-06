"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { allNavItems, navGroups } from "@/lib/nav";
import { searchIndex } from "@/data/search";

type ThemeMode = "system" | "dark" | "light";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"obsidian" | "parchment">("obsidian");
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("kod-theme");
    } catch {
      /* storage may be unavailable */
    }
    setThemeMode(stored === "dark" || stored === "light" || stored === "system" ? stored : "system");
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const sync = () => {
      const next =
        themeMode === "light" || (themeMode === "system" && media.matches)
          ? "parchment"
          : "obsidian";
      document.documentElement.dataset.theme = next;
      setResolvedTheme(next);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [themeMode]);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setThemeMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!themeMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) setThemeMenuOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [themeMenuOpen]);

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
        setThemeMenuOpen(false);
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

  const applyTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
    try {
      localStorage.setItem("kod-theme", mode);
    } catch {
      /* storage may be unavailable */
    }
    setThemeMenuOpen(false);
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
          <div className="theme-control" ref={themeRef}>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setThemeMenuOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={themeMenuOpen}
              aria-label={`Theme: ${themeMode}. Choose a theme`}
              title="Choose theme"
            >
              <span aria-hidden="true">{resolvedTheme === "obsidian" ? "☾" : "☀"}</span>
            </button>
            {themeMenuOpen && (
              <div className="theme-menu" role="menu" aria-label="Theme">
                <span className="theme-menu-title">Appearance</span>
                {([
                  { mode: "system" as ThemeMode, label: "System", hint: "Follows your device" },
                  { mode: "light" as ThemeMode, label: "Light", hint: "Parchment" },
                  { mode: "dark" as ThemeMode, label: "Dark", hint: "Obsidian" },
                ]).map((option) => (
                  <button
                    key={option.mode}
                    type="button"
                    role="menuitemradio"
                    aria-checked={themeMode === option.mode}
                    className="theme-option"
                    onClick={() => applyTheme(option.mode)}
                  >
                    <span className="theme-option-glyph" aria-hidden="true">
                      {option.mode === "system" ? "◐" : option.mode === "light" ? "☀" : "☾"}
                    </span>
                    <span>
                      <strong>{option.label}</strong>
                      <small>{option.hint}</small>
                    </span>
                    {themeMode === option.mode && <span className="theme-check" aria-hidden="true">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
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
