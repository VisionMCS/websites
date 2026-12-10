import React from "react";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import PrintTile from "./PrintTile";

export default function ListView({ open, onOpenPrint, query = "" }: { open: boolean; onOpenPrint: (pi: number) => void; query?: string }) {
  const { t, fmt } = useI18n();
  const q = query.trim().toLowerCase();
  const rows = PRINTS.map((p, i) => ({ p, i })).filter(({ p }) => !q || p.t.toLowerCase().includes(q) || p.a.toLowerCase().includes(q));
  return (
    <section id="list" className={open ? "open" : ""}>
      <h2>{t.listTitle}</h2>
      {q && <div className="search-note">{rows.length} · “{query}”</div>}
      <div className="l-grid">
        {rows.map(({ p, i }) => (
          <div key={i} className="card" onClick={() => onOpenPrint(i)}>
            <PrintTile i={i} className="cimg" />
            <div className="ct">{p.t}</div>
            <div className="ca">{p.a}</div>
            <div className="cp">{fmt(p.p)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
