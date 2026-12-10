import React from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import GalleryPage from "./pages/GalleryPage";
import ShopPage from "./pages/ShopPage";
import PrintDetailPage from "./pages/PrintDetailPage";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import { useI18n } from "./i18n";
import { useCommerce } from "./commerce";

/**
 * App shell: a persistent top nav shared by every page, plus the route table.
 * 应用外壳：所有页面共用的持久导航 + 路由表。
 *
 *   /            the WebGL gallery hall (home)
 *   /shop        flat collection grid (supports ?q= search)
 *   /print/:id   product detail
 *   /cart        shopping bag + checkout
 *   /wishlist    saved prints
 */
export default function App() {
  const { wish } = useI18n();
  const commerce = useCommerce();
  const navigate = useNavigate();
  const location = useLocation();

  const onGallery = location.pathname === "/";
  const onSearch = (q: string) =>
    navigate(q.trim() ? `/shop?q=${encodeURIComponent(q)}` : "/shop", { replace: true });

  return (
    <>
      <Nav
        scrolled={!onGallery}
        bagCount={commerce.count}
        wishCount={wish.length}
        onNav={(target) => { if (target === "list") navigate("/shop"); else if (target === "gallery") navigate("/"); }}
        onBag={() => navigate("/cart")}
        onLogo={() => navigate("/")}
        onSearch={onSearch}
        onOpenWishlist={() => navigate("/wishlist")}
      />

      <Routes>
        <Route path="/" element={<GalleryPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/print/:id" element={<PrintDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
