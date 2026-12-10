import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import PrintTile from "../components/PrintTile";

/**
 * Shop route "/shop" — the flat collection grid as its own page.
 * 商店页 "/shop" —— 独立的平铺作品列表。读 ?q= 过滤。
 */
export default function ShopPage() {
  const { t, fmt } = useI18n();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const rows = PRINTS.map((p, i) => ({ p, i })).filter(({ p }) => !q || p.t.toLowerCase().includes(q) || p.a.toLowerCase().includes(q));

  return (
    <section className="page shop-page">
      <div className="page-inner">
        <button className="page-back" onClick={() => navigate("/")}>{t.backToGallery}</button>
        <h2 className="page-title">{q ? `${t.listTitle} · “${params.get("q")}”` : t.listTitle}</h2>
        <div className="l-grid">
          {rows.map(({ p, i }) => (
            <div key={i} className="card" onClick={() => navigate(`/print/${i}`)}>
              <PrintTile i={i} className="cimg" />
              <div className="ct">{p.t}</div>
              <div className="ca">{p.a}</div>
              <div className="cp">{fmt(p.p)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
