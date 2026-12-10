import React from "react";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import PrintTile from "./PrintTile";

// Right-side wishlist panel (demo state, in-memory only).
export default function WishlistPanel({ open, onClose, onOpenPrint }: { open: boolean; onClose: () => void; onOpenPrint: (pi: number) => void }) {
  const { t, fmt, wish, toggleWish } = useI18n();
  return (
    <aside className={"drawer wish-drawer" + (open ? " open" : "")}>
      <div className="dh"><h3>{t.wishlist}</h3><button onClick={onClose}>✕</button></div>
      <div className="ditems">
        {wish.length === 0 ? <div className="dempty">{t.wishEmpty}</div> : wish.map((i) => {
          const p = PRINTS[i];
          return (
            <div key={i} className="ditem">
              <div className="dthumbwrap" onClick={() => { onClose(); onOpenPrint(i); }}><PrintTile i={i} className="dthumb" /></div>
              <div className="dinfo">
                <div className="dt">{p.t}</div>
                <div className="da">{p.a}</div>
                <div className="ds">{fmt(p.p)}</div>
                <div className="drow">
                  <span />
                  <button className="trash" onClick={() => toggleWish(i)}>{t.remove}</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
