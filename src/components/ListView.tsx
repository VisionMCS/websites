import React from "react";
import { PRINTS } from "../data/gallery";
import PrintTile from "./PrintTile";

export default function ListView({ open, onOpenPrint }: { open: boolean; onOpenPrint: (pi: number) => void }) {
  return (
    <section id="list" className={open ? "open" : ""}>
      <h2>Haunted Hall — All Prints</h2>
      <div className="l-grid">
        {PRINTS.map((p, i) => (
          <div key={i} className="card" onClick={() => onOpenPrint(i)}>
            <PrintTile i={i} className="cimg" />
            <div className="ct">{p.t}</div>
            <div className="ca">{p.a}</div>
            <div className="cp">$ {p.p.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
