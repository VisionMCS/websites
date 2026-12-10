import React, { useLayoutEffect, useRef } from "react";
import { PRINTS } from "../data/gallery";
import type { BagItem } from "../data/gallery";
import { applyCropToEl } from "../utils/crop";
import { bagTotal } from "../utils/bag";

function Thumb({ i }: { i: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => { applyCropToEl(ref.current, i); }, [i]);
  return <div className="dthumb" ref={ref} />;
}

interface Props { bag: BagItem[]; open: boolean; onClose: () => void; onInc: (ix: number) => void; onDec: (ix: number) => void; onDel: (ix: number) => void }

export default function BagDrawer({ bag, open, onClose, onInc, onDec, onDel }: Props) {
  const total = bagTotal(bag, (i) => PRINTS[i].p);
  return (
    <aside className={"drawer" + (open ? " open" : "")}>
      <div className="dh"><h3>Your Bag</h3><button onClick={onClose}>✕</button></div>
      <div className="ditems">
        {bag.length === 0 ? <div className="dempty">YOUR BAG IS EMPTY</div> : bag.map((x, ix) => {
          const p = PRINTS[x.i];
          return (
            <div key={ix} className={"ditem" + (x.new ? " new" : "")}>
              <Thumb i={x.i} />
              <div className="dinfo">
                <div className="dt">{p.t}</div>
                <div className="da">{p.a}</div>
                <div className="ds">{x.size}{x.frame !== "Unframed" ? " · " + x.frame : ""}</div>
                <div className="drow">
                  <div className="dqty">
                    <button onClick={() => onDec(ix)}>−</button><span>{x.qty}</span><button onClick={() => onInc(ix)}>+</button>
                  </div>
                  <button className="trash" onClick={() => onDel(ix)}>Remove</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="dfoot">
        <div className="sub"><span>Subtotal</span><span>$ {total.toFixed(2)}</span></div>
        <button className="co">CHECKOUT →</button>
      </div>
    </aside>
  );
}
