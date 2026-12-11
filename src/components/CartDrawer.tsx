import React, { useEffect, useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import { useCommerce } from "../commerce";
import { useUi } from "../ui";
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
 * Cart drawer — a global slide-in popup, available on every route without
 * leaving the page. The dedicated "/cart" route (CartPage) stays the full
 * checkout destination; this drawer is the quick view and links to it.
 * 购物车弹窗 —— 全局侧滑抽屉，任何页面都能在不跳转的情况下快速查看；
 * 独立页 "/cart"（CartPage）仍是完整结算去处，抽屉是快捷视图并链向它。
 */
export default function CartDrawer() {
  const { t, fmt } = useI18n();
  const navigate = useNavigate();
  const { lines, update, remove } = useCommerce();
  const { cartOpen, closeCart } = useUi();
  const total = lines.reduce((s, l) => s + l.unitPrice.amount * l.quantity, 0);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeCart(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, closeCart]);

  const viewCart = () => { closeCart(); navigate("/cart"); };

  return (
    <>
      {cartOpen && <div className="drawer-backdrop" onClick={closeCart} />}
      <aside className={"drawer" + (cartOpen ? " open" : "")} role="dialog" aria-modal="true" aria-label={t.yourBag}>
        <div className="dh">
          <h3>{t.yourBag}</h3>
          <button aria-label={t.bag} onClick={closeCart}>✕</button>
        </div>
        <div className="ditems">
          {lines.length === 0 ? (
            <div className="dempty">{t.emptyBag}</div>
          ) : lines.map((l) => {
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
        {lines.length > 0 && (
          <div className="dfoot">
            <div className="sub"><span>{t.subtotal}</span><span>{fmt(total)}</span></div>
            <button className="co" onClick={viewCart}>{t.viewCart}</button>
            <button className="dlink" onClick={() => { closeCart(); navigate("/shop"); }}>{t.continueShopping}</button>
          </div>
        )}
      </aside>
    </>
  );
}
