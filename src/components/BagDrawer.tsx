import React, { useEffect, useLayoutEffect, useRef } from "react";
import { PRINTS } from "../data/gallery";
import type { BagItem } from "../data/gallery";
import { useI18n } from "../i18n";
import { applyCropToEl } from "../utils/crop";
import { bagTotal } from "../utils/bag";

function Thumb({ i }: { i: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => { applyCropToEl(ref.current, i); }, [i]);
  // Recompute crop once fonts/animation settle the box size. / 字体与动画稳定后重算裁切，避免截断。
  useEffect(() => {
    const el = ref.current; if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => applyCropToEl(el, i));
    ro.observe(el);
    return () => ro.disconnect();
  }, [i]);
  return <div className="dthumb" ref={ref} />;
}

interface Props { bag: BagItem[]; open: boolean; onClose: () => void; onInc: (ix: number) => void; onDec: (ix: number) => void; onDel: (ix: number) => void }

export default function BagDrawer({ bag, open, onClose, onInc, onDec, onDel }: Props) {
  const { t, fmt } = useI18n();
  const total = bagTotal(bag, (i) => PRINTS[i].p);
  return (
    <aside className={"drawer" + (open ? " open" : "")}>
      <div className="dh"><h3>{t.yourBag}</h3><button onClick={onClose}>✕</button></div>
      <div className="ditems">
        {bag.length === 0 ? <div className="dempty">{t.emptyBag}</div> : bag.map((x, ix) => {
          const p = PRINTS[x.i];
          return (
            <div key={ix} className={"ditem" + (x.new ? " new" : "")}>
              <Thumb i={x.i} />
              <div className="dinfo">
                <div className="dtop">
                  <div className="dt">{p.t}</div>
                  <div className="dprice">{fmt(p.p)}</div>
                </div>
                <div className="da">{p.a}</div>
                <div className="ds">{x.size}{x.frame !== t.frameV[0] ? " · " + x.frame : ""}</div>
                <div className="drow">
                  <div className="dqty">
                    <button onClick={() => onDec(ix)}>−</button><span>{x.qty}</span><button onClick={() => onInc(ix)}>+</button>
                  </div>
                  <button className="trash" onClick={() => onDel(ix)}>{t.remove}</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="dfoot">
        <div className="sub"><span>{t.subtotal}</span><span>{fmt(total)}</span></div>
        <button className="co">{t.checkout}</button>
      </div>
    </aside>
  );
}
