"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import Link from "next/link";

import ArrowIcon from "../_components/ArrowIcon";
import { MANUFACTURER_CATEGORIES, MANUFACTURERS, manufacturerWebsite, monogram } from "../_lib/manufacturers";

/* Chip rail + directory panel, laid out like the Products by System Type explorer: chips
   with counts (one sticky swipe row on phones, via .amz-sys-rail / .amz-sys-tabs), then a
   light panel with the heading, a search box and the manufacturer cards. Manufacturers
   without a logo file yet fall back to a monogram badge rather than a broken <img>. */

const COUNTS = new Map(MANUFACTURER_CATEGORIES.map((c) => [c, MANUFACTURERS.filter((m) => m.category === c).length]));

const linkStyle: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14.5, color: "#1462A7", textDecoration: "none" };

function Chip({ label, count, active, onPick }: { label: string; count: number; active: boolean; onPick: (el: HTMLElement) => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={(e) => onPick(e.currentTarget)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        height: 44,
        padding: "0 18px",
        borderRadius: 999,
        border: active ? "1.5px solid #1462A7" : "1px solid #E3E5E8",
        background: active ? "#1462A7" : "#FFFFFF",
        color: active ? "#FFFFFF" : "#191C1F",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: 14.5,
        cursor: "pointer",
        whiteSpace: "nowrap",
        transition: "background-color 200ms ease, border-color 200ms ease, color 200ms ease",
      }}
    >
      {label}
      <span
        aria-hidden
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: 22,
          height: 20,
          padding: "0 6px",
          borderRadius: 999,
          background: active ? "rgba(255,255,255,.22)" : "#F1F2F4",
          color: active ? "#FFFFFF" : "#5A6068",
          fontFamily: "var(--font-mono)",
          fontSize: 11.5,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {count}
      </span>
    </button>
  );
}

export default function ManufacturerDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Pick a category: bring the tapped chip into view in the swipe row and, if the reader is
  // already down in the list, return to the top of the panel.
  const pick = (next: string | null, chip: HTMLElement) => {
    setCategory(next);
    chip.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 0) {
      const rail = chip.closest<HTMLElement>(".amz-sys-rail");
      const offset = (rail ? rail.getBoundingClientRect().bottom : 0) + 12;
      window.scrollTo({ top: panel.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
    }
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MANUFACTURERS.filter((m) => {
      if (category && m.category !== category) return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
    });
  }, [query, category]);

  const title = category ?? "All Manufacturers";
  const blurb = category
    ? `The ${COUNTS.get(category)} manufacturer${COUNTS.get(category) === 1 ? "" : "s"} we represent in ${category.toLowerCase()}.`
    : "Every manufacturer we represent, A to Z. Pick a category to narrow the list, or search by name.";

  return (
    <div>
      {/* Chip rail */}
      <div className="amz-sys-rail" style={{ marginBottom: 28 }}>
        <div className="amz-sys-tabs" role="group" aria-label="Filter by category" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Chip label="All Categories" count={MANUFACTURERS.length} active={category === null} onPick={(el) => pick(null, el)} />
          {MANUFACTURER_CATEGORIES.map((c) => (
            <Chip key={c} label={c} count={COUNTS.get(c) ?? 0} active={category === c} onPick={(el) => pick(category === c ? null : c, el)} />
          ))}
        </div>
      </div>

      {/* Directory panel */}
      <div ref={panelRef} className="amz-mfr-panel" style={{ background: "#F9FAFB", border: "1px solid #E3E5E8", borderRadius: 20, padding: "clamp(24px,3.4vw,40px)" }}>
        <div className="amz-dir-head" style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-start", justifyContent: "space-between", marginBottom: 26 }}>
          <div style={{ maxWidth: "56ch" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(1.375rem,1.2rem + .8vw,1.75rem)", lineHeight: 1.2, letterSpacing: "-.012em", margin: "0 0 10px" }}>{title}</h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.65, color: "#444444", margin: 0 }}>{blurb}</p>
          </div>
          <div style={{ flex: "none", width: "min(100%,260px)" }}>
            <label style={{ position: "relative", display: "block" }}>
              <span className="sr-only">Search Manufacturers</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search manufacturers…"
                style={{
                  width: "100%",
                  height: 44,
                  padding: "0 16px",
                  borderRadius: 999,
                  border: "1px solid #C7CBD1",
                  background: "#FFFFFF",
                  fontFamily: "var(--font-body)",
                  fontSize: 14.5,
                  color: "#191C1F",
                  outline: "none",
                }}
              />
            </label>
            <p aria-live="polite" style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "#5A6068", margin: "8px 0 0 16px" }}>
              {results.length} of {MANUFACTURERS.length} manufacturers
            </p>
          </div>
        </div>

        {results.length === 0 ? (
          <p style={{ fontSize: 15, color: "#5A6068", margin: 0 }}>No manufacturer matches “{query}”.</p>
        ) : (
          <ul className="amz-mfr-grid" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,240px),1fr))", gap: 14 }}>
            {results.map((m) => (
              <li key={m.name} className="amz-partner-card" style={{ display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid #E3E5E8", borderRadius: 14, padding: "18px 20px" }}>
                <div style={{ height: 44, display: "flex", alignItems: "center", marginBottom: 14 }}>
                  {m.logo ? (
                    <Image src={m.logo} alt={m.name} width={300} height={68} style={{ maxHeight: 36, maxWidth: 150, width: "auto", height: "auto" }} />
                  ) : (
                    <span aria-hidden style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 10, background: "#EEF5FC", color: "#1462A7", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>
                      {monogram(m.name)}
                    </span>
                  )}
                </div>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, letterSpacing: "-.004em", margin: "0 0 6px", color: "#191C1F" }}>{m.name}</p>
                <p style={{ fontFamily: "var(--font-display)", fontStretch: "75%", fontWeight: 700, fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "#5A6068", margin: "0 0 16px" }}>{m.category}</p>
                {manufacturerWebsite(m.name) && (
                  <a
                    href={manufacturerWebsite(m.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="amz-link-arrow"
                    style={{ marginTop: "auto", marginBottom: 10, fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13.5, color: "#1462A7", textDecoration: "none" }}
                  >
                    Visit Website ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {m.categorySlug ? (
                  <Link
                    href={`/products-by-system-type?category=${m.categorySlug}`}
                    className="amz-link-arrow"
                    style={{ marginTop: manufacturerWebsite(m.name) ? 0 : "auto", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13.5, color: "#1462A7", textDecoration: "none" }}
                  >
                    <span className="amz-mfr-view">View </span>Product Range →
                  </Link>
                ) : (
                  <span style={{ marginTop: manufacturerWebsite(m.name) ? 0 : "auto", fontSize: 13.5, color: "#9CA2AB" }}>Ask an Engineer for Specifics</span>
                )}
              </li>
            ))}
          </ul>
        )}

        <div className="amz-dir-foot" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20, marginTop: 26, paddingTop: 22, borderTop: "1px solid #E3E5E8" }}>
          <Link href="/contact" className="amz-link-arrow" style={linkStyle}>
            Ask an Engineer About a Manufacturer
            <ArrowIcon />
          </Link>
          <Link href="/products-by-system-type" className="amz-link-arrow" style={linkStyle}>
            Browse by System Type Instead
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </div>
  );
}
