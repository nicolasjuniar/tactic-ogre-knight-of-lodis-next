"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export interface FilterOption {
  label: string;
  value: string;
}

/**
 * Generic client-side filter for server-rendered lists. Each filterable item
 * must carry data-filter-item, data-search and data-category attributes.
 */
export function ListFilter({ categories, scopeClass }: { categories: string[]; scopeClass: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [count, setCount] = useState(0);
  const scoped = useRef<HTMLElement | null>(null);

  useEffect(() => {
    scoped.current = document.querySelector<HTMLElement>(`.${scopeClass}`);
    const items = Array.from(document.querySelectorAll<HTMLElement>(`.${scopeClass} [data-filter-item]`));
    setCount(items.length);
  }, [scopeClass]);

  useEffect(() => {
    const root = scoped.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-filter-item]"));
    const q = query.trim().toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((el) => {
      const hay = (el.dataset.search ?? "").toLowerCase();
      const cat = el.dataset.category ?? "";
      const match =
        (category === "All" || cat === category) &&
        words.every((w) => hay.includes(w));
      el.style.display = match ? "" : "none";
      if (match) shown += 1;
    });
    setCount(shown);
  }, [query, category]);

  const chips = useMemo(() => ["All", ...categories], [categories]);

  return (
    <div className="filterbar">
      <input
        className="filter-input"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter this list…"
        aria-label="Filter entries"
      />
      <div className="filter-chips">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            className="filter-chip"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <span className="filter-count" aria-live="polite">{count} shown</span>
    </div>
  );
}
