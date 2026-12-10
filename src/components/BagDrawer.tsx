import React, { useEffect, useLayoutEffect, useRef } from "react";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import { useCommerce } from "../commerce";
import { applyCropToEl } from "../utils/crop";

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

interface Props { open: boolean; onClose: () => void }

/**
 * Shopping bag drawer. Reads its cart entirely from the commerce SDK, so it
 * works the same whether the backend is the local demo or a live Shopify cart.
 * 购物车抽屉完全从电商 SDK 读取数据，本地演示或真实 Shopify 购物车表现一致。
 */
export default function BagDrawer({ open, onClose }: Props) {
  const { t, fmt } = useI18n();
  const { lines, update, remove, checkout, checkoutState, lastResult, error, justAddedId } = useCommerce();
  const total = lines.reduce((s, l) => s + l.unitPrice.amount * l.quantity, 0);

  return (
    <aside className={"drawer" + (open ? " open" : "")}>
      <div className="dh"><h3>{t.yourBag}</h3><button onClick={onClose}>✕</button></div>
      <div className="ditems">
        {lines.length === 0 ? <div className="dempty">{t.emptyBag}</div> : lines.map((l) => {
          const idx = l.artworkIndex ?? Number(l.productId);
          const p = PRINTS[idx];
          const showFrame = l.selections.frame && l.selections.frame !== t.frameV[0];
          return (
            <div key={l.id} className={"ditem" + (justAddedId === l.id ? " new" : "")}>
              <Thumb i={idx} />
              <div className="dinfo">
                <div className="dtop">
                  <div className="dt">{l.title || p?.t}</div>
                  <div className="dprice">{fmt(l.unitPrice.amount)}</div>
                </div>
                <div className="da">{p?.a}</div>
                <div className="ds">{l.selections.size}{showFrame ? " · " + l.selections.frame : ""}</div>
                <div className="drow">
                  <div className="dqty">
                    <button onClick={() => update(l.id, l.quantity - 1)}>−</button><span>{l.quantity}</span><button onClick={() => update(l.id, l.quantity + 1)}>+</button>
                  </div>
                  <button className="trash" onClick={() => remove(l.id)}>{t.remove}</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="dfoot">
        <div className="sub"><span>{t.subtotal}</span><span>{fmt(total)}</span></div>
        <button className="co" disabled={checkoutState === "loading"} onClick={() => { void checkout().catch(() => undefined); }}>
          {checkoutState === "loading" ? t.checkoutBusy : t.checkout}
        </button>
        {checkoutState === "done" && lastResult?.ok && <p className="co-msg ok">{lastResult.orderId ? `${lastResult.message}` : lastResult.message}</p>}
        {(checkoutState === "error" || error) && <p className="co-msg err">{error ?? t.checkoutFailed}</p>}
        {lines.length > 0 && checkoutState === "idle" && !error && <p className="co-note">{t.checkoutHint}</p>}
      </div>
    </aside>
  );
}
