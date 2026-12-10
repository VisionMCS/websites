import React from "react";
import { useNavigate } from "react-router-dom";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import PrintTile from "../components/PrintTile";

/**
 * Wishlist route "/wishlist" — saved prints as a page.
 * 心愿单页 "/wishlist" —— 收藏作品独立成页。
 */
export default function WishlistPage() {
  const { t, fmt, wish, toggleWish } = useI18n();
  const navigate = useNavigate();
  const items = wish.map((i) => ({ p: PRINTS[i], i })).filter((x) => x.p);

  return (
    <section className="page wish-page">
      <div className="page-inner">
        <button className="page-back" onClick={() => navigate(-1)}>{t.backToGallery}</button>
        <h2 className="page-title">{t.wishlist}</h2>
        {items.length === 0 ? (
          <div className="cart-empty"><p>{t.wishEmpty}</p></div>
        ) : (
          <div className="l-grid">
            {items.map(({ p, i }) => (
              <div key={i} className="card" onClick={() => navigate(`/print/${i}`)}>
                <PrintTile i={i} className="cimg" />
                <div className="ct">{p.t}</div>
                <div className="ca">{p.a}</div>
                <div className="cp">{fmt(p.p)}</div>
                <button className="trash wish-remove" onClick={(e) => { e.stopPropagation(); toggleWish(i); }}>{t.remove}</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
