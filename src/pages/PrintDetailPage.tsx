import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductPage from "../components/ProductPage";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import { useCommerce } from "../commerce";

/**
 * Product detail route "/print/:id" — its own page with a shareable URL.
 * 商品详情页 "/print/:id" —— 拥有独立、可分享的 URL。
 */
export default function PrintDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useI18n();
  const commerce = useCommerce();
  const [toast, setToast] = useState(false);

  const pi = Number(id);
  if (!Number.isInteger(pi) || pi < 0 || pi >= PRINTS.length) {
    return (
      <section className="page detail-page">
        <div className="page-inner">
          <h2 className="page-title">404</h2>
          <button className="page-back" onClick={() => navigate("/shop")}>{t.viewFullList}</button>
        </div>
      </section>
    );
  }

  const back = () => (window.history.length > 1 ? navigate(-1) : navigate("/shop"));

  return (
    <>
      <ProductPage
        printIndex={pi}
        openRect={null}
        onClose={back}
        onOpenPrint={(next: number) => navigate(`/print/${next}`)}
        onAddToBag={(item: { i: number; size: string; frame: string; qty: number }) => {
          commerce.add(String(item.i), { size: item.size, frame: item.frame }, item.qty);
          setToast(true);
          setTimeout(() => setToast(false), 2600);
        }}
      />
      {toast && (
        <div className="added-toast">
          <span>{t.addToBag} ✓</span>
          <button onClick={() => navigate("/cart")}>{t.yourBag} →</button>
        </div>
      )}
    </>
  );
}
