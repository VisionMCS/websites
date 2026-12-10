import React, { useEffect, useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import { useCommerce } from "../commerce";
import { applyCropToEl } from "../utils/crop";

function Thumb({ i }: { i: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => { applyCropToEl(ref.current, i); }, [i]);
  useEffect(() => {
    const el = ref.current; if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => applyCropToEl(el, i));
    ro.observe(el); return () => ro.disconnect();
  }, [i]);
  return <div className="dthumb" ref={ref} />;
}

/**
 * Cart route "/cart" — the shopping bag as a dedicated page.
 * 购物车页 "/cart" —— 将购物袋升级为独立页面（含结算）。
 */
export default function CartPage() {
  const { t, fmt } = useI18n();
  const navigate = useNavigate();
  const { lines, update, remove, checkout, checkoutState, lastResult, error } = useCommerce();
  const total = lines.reduce((s, l) => s + l.unitPrice.amount * l.quantity, 0);

  return (
    <section className="page cart-page">
      <div className="page-inner">
        <button className="page-back" onClick={() => navigate(-1)}>{t.backToGallery}</button>
        <h2 className="page-title">{t.yourBag}</h2>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>{t.emptyBag}</p>
            <button className="co" onClick={() => navigate("/shop")}>{t.viewFullList}</button>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-lines">
              {lines.map((l) => {
                const idx = l.artworkIndex ?? Number(l.productId);
                const p = PRINTS[idx];
                const showFrame = l.selections.frame && l.selections.frame !== t.frameV[0];
                return (
                  <div key={l.id} className="ditem">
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
            <aside className="cart-summary">
              <div className="sub"><span>{t.subtotal}</span><span>{fmt(total)}</span></div>
              <button className="co" disabled={checkoutState === "loading"} onClick={() => { void checkout().catch(() => undefined); }}>
                {checkoutState === "loading" ? t.checkoutBusy : t.checkout}
              </button>
              <button className="ghost" onClick={() => navigate("/shop")}>{t.continueShopping}</button>
              {checkoutState === "done" && lastResult?.ok && <p className="co-msg ok">{lastResult.message}</p>}
              {(checkoutState === "error" || error) && <p className="co-msg err">{error ?? t.checkoutFailed}</p>}
              {checkoutState === "idle" && !error && <p className="co-note">{t.checkoutHint}</p>}
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
