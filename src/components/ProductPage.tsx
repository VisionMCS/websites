import React, { useLayoutEffect, useRef, useState } from "react";
import { PRINTS, OPTS, ACC, RM } from "../data/gallery";
import type { Sel } from "../data/gallery";
import { applyCropToEl } from "../utils/crop";
import PrintTile from "./PrintTile";

export interface OpenRect { left: number; top: number; width: number; height: number }
interface Props {
  printIndex: number;
  openRect: OpenRect | null;
  onClose: () => void;
  onOpenPrint: (pi: number) => void;
  onAddToBag: (item: { i: number; size: string; frame: string; qty: number }) => void;
}

// Product page overlay. Opens from a WebGL print via a flyer animation, then stays mounted
// while the WebGL scene keeps rendering behind it (page is an opaque layer, like the original).
export default function ProductPage({ printIndex, openRect, onClose, onOpenPrint, onAddToBag }: Props) {
  const p = PRINTS[printIndex];
  const [sel, setSel] = useState<Sel>({ Paper: 0, Size: 0, Signature: 0, Frame: 0 });
  const [qty, setQty] = useState(1);
  const [inRight, setInRight] = useState(false);
  const imgRef = useRef<HTMLDivElement | null>(null);
  const openRef = useRef(false);

  function reveal() { setInRight(true); }

  useLayoutEffect(() => {
    const target = imgRef.current;
    if (!target) return;
    applyCropToEl(target, printIndex); // main image always shows the cropped sheet cell
    if (openRef.current) { target.classList.remove("cloak"); reveal(); openRef.current = false; return; } // skip flyer on related-switch
    if (RM || !openRect) { target.classList.remove("cloak"); reveal(); return; }
    const r = target.getBoundingClientRect();
    const flyer = document.createElement("div");
    flyer.className = "flyer";
    flyer.style.cssText = `left:${openRect.left}px;top:${openRect.top}px;width:${openRect.width}px;height:${openRect.height}px;position:fixed`;
    applyCropToEl(flyer, printIndex);
    document.body.appendChild(flyer);
    target.classList.add("cloak");
    const dx = r.left - openRect.left, dy = r.top - openRect.top, sX = r.width / openRect.width, sY = r.height / openRect.height;
    const a = flyer.animate([{ transform: "translate(0,0) scale(1,1)" }, { transform: `translate(${dx}px,${dy}px) scale(${sX},${sY})` }], { duration: 300, easing: "cubic-bezier(.25,.75,.25,1)", fill: "forwards" });
    a.onfinish = () => { flyer.remove(); target.classList.remove("cloak"); };
    const t = window.setTimeout(reveal, RM ? 0 : 1000);
    return () => { clearTimeout(t); if (flyer.isConnected) flyer.remove(); };
  }, [printIndex]);

  const optRow = (k: keyof Sel) => (
    <div className="opt">
      <div className="olabel">{k}: <b className="cur-val">{OPTS[k][sel[k]]}</b></div>
      <div className="chips">
        {k === "Frame"
          ? OPTS[k].map((o, ix) => (
              <button key={ix} className={"fchip" + (ix === sel[k] ? " on" : "")} onClick={() => setSel((s) => ({ ...s, [k]: ix } as Sel))}>
                <PrintTile i={printIndex} className={"thumb " + [" ", "ring1", "ring2"][ix]} />
                <span>{o}</span>
              </button>
            ))
          : OPTS[k].map((o, ix) => (
              <button key={ix} className={"chip" + (ix === sel[k] ? " on" : "")} onClick={() => setSel((s) => ({ ...s, [k]: ix } as Sel))}>{o}</button>
            ))}
      </div>
    </div>
  );

  const band = [0, 1, 2, 3].map((o) => (printIndex + o) % 9);

  return (
    <section id="page" className="open">
      <div className="p-wrap"><div className="p-grid">
        <div className="p-left">
          <div className="p-img cloak" ref={imgRef} />
          <div className="p-meta" style={{ opacity: inRight ? 1 : 0 }}>
            <span>1/1</span>
            <span className="it" onClick={onClose}><svg viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z" /><path d="M3 7l9 5 9-5" /><path d="M12 12v10" /></svg>View in room</span>
            <span className="it"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z" /></svg></span>
          </div>
        </div>
        <div className={"p-right" + (inRight ? " in" : "")}>
          <h2 className="p-title">{p.t}</h2>
          <div className="p-artist">{p.a}, {p.y}</div>
          <p className="p-desc">{p.desc}</p>
          <div className="p-price">$ {p.p.toFixed(2)}</div>
          <div className="p-tax">Prices include VAT. Shipping calculated at checkout.</div>
          {optRow("Paper")}{optRow("Size")}{optRow("Signature")}{optRow("Frame")}
          <div className="buy">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
            </div>
            <button className="add" onClick={() => onAddToBag({ i: printIndex, size: OPTS.Size[sel.Size], frame: OPTS.Frame[sel.Frame], qty })}>ADD TO BAG</button>
          </div>
          <div className="acc">
            {ACC.map((a, ix) => <AccRow key={ix} {...a} />)}
          </div>
        </div>
      </div>
      <div className={"band" + (inRight ? " in" : "")}>
        <h3>Get the Collection</h3>
        <div className="band-cards">
          {band.map((ii) => (
            <div key={ii} className="card" onClick={() => { openRef.current = true; onOpenPrint(ii); }}>
              <PrintTile i={ii} className="cimg" />
              <div className="ct">{PRINTS[ii].t}</div>
              <div className="ca">{PRINTS[ii].a}</div>
              <div className="cp">$ {PRINTS[ii].p.toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

function AccRow({ h, body }: { h: string; body: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  return (
    <div className={"row" + (open ? " open" : "")}>
      <button className="q" onClick={() => setOpen((o) => !o)}>{h}<span className="pm">+</span></button>
      <div className="body" ref={ref} style={{ maxHeight: open ? (ref.current ? ref.current.scrollHeight + "px" : "9999px") : 0 }}>
        <p>{body}</p>
      </div>
    </div>
  );
}
