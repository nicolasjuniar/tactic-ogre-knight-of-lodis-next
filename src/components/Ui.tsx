import type { ReactNode } from "react";
import { sourceLabels } from "@/data/sources";
import type { Element, SourceKey } from "@/lib/types";

export function PageHead({
  eyebrow,
  title,
  description,
  sources,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  sources?: SourceKey[];
  children?: ReactNode;
}) {
  return (
    <div className="page-head">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      {sources && <SourceRow sources={sources} />}
      {children}
    </div>
  );
}

export function SourceRow({ sources, label = "Compiled from" }: { sources: SourceKey[]; label?: string }) {
  return (
    <div className="source-row">
      {label && <span className="label">{label}</span>}
      {sources.map((s) => (
        <span className="badge" key={s}>
          <span className={`dot ${s}`} aria-hidden="true" />
          {sourceLabels[s] ?? s}
        </span>
      ))}
    </div>
  );
}

export function SectionHead({ title, count }: { title: string; count?: number }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {count !== undefined && <span className="count">{count} entries</span>}
    </div>
  );
}

export function ElementTag({ element }: { element: Element }) {
  const slug = element.toLowerCase();
  return (
    <span className="badge">
      <span className={`element-dot el-${slug}`} aria-hidden="true" />
      {element}
    </span>
  );
}

export function Stars({ rating }: { rating: number }) {
  if (rating === 0) return <span className="badge muted">Enemy only</span>;
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}<span className="off">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export function StatList({ stats }: { stats: { hp: number; mp: number; str: number; int: number; agi: number } }) {
  return (
    <div className="stat-list">
      {(["hp", "mp", "str", "int", "agi"] as const).map((k) => (
        <div className="stat-cell" key={k}>
          <span>{k}</span>
          <strong>{stats[k]}</strong>
        </div>
      ))}
    </div>
  );
}

export function Sigil() {
  return (
    <svg className="sigil" viewBox="0 0 240 240" role="img" aria-label="Decorative octagonal seal">
      <g fill="none" stroke="var(--gold-dim)" strokeWidth="1">
        <circle cx="120" cy="120" r="92" />
        <circle cx="120" cy="120" r="82" strokeDasharray="2 6" />
        <polygon points="120,28 185,55 212,120 185,185 120,212 55,185 28,120 55,55" />
        <polygon points="120,55 165,75 185,120 165,165 120,185 75,165 55,120 75,75" stroke="var(--gold)" />
        <path d="M120 55 L120 185 M55 120 L185 120 M75 75 L165 165 M165 75 L75 165" />
      </g>
      <g fill="var(--gold)" fontFamily="var(--font-display)" fontSize="26" textAnchor="middle">
        <text x="120" y="115">✦</text>
        <text x="120" y="147" fontSize="13" letterSpacing="4">LODIS</text>
      </g>
    </svg>
  );
}
