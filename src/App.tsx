import React, { useEffect } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import CartDrawer from "./components/CartDrawer";
import GalleryPage from "./pages/GalleryPage";
import ShopPage from "./pages/ShopPage";
import PrintDetailPage from "./pages/PrintDetailPage";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import { useI18n } from "./i18n";
import { useCommerce } from "./commerce";
import { UiProvider, useUi } from "./ui";

/**
 * App shell: a persistent top nav + cart drawer shared by every page, and the
 * route table. The bag has BOTH a slide-in drawer (quick view, no navigation)
 * and a dedicated "/cart" page (full checkout) — the drawer links to the page.
 * 应用外壳：所有页面共用的持久导航 + 购物车抽屉 + 路由表。
 * 购物车同时提供“侧滑弹窗（不跳转的快捷查看）”和“独立页 /cart（完整结算）”，弹窗链向页面。
 *
 *   /            the WebGL gallery hall (home)
 *   /shop        flat collection grid (supports ?q= search)
 *   /print/:id   product detail
 *   /cart        shopping bag page + checkout
 *   /wishlist    saved prints
 */
export default function App() {
  return (
    <UiProvider>
      <Shell />
    </UiProvider>
  );
}

function Shell() {
  const { wish } = useI18n();
  const commerce = useCommerce();
  const navigate = useNavigate();
  const location = useLocation();
  const { openCart, closeCart } = useUi();

  const onGallery = location.pathname === "/";
  const onSearch = (q: string) =>
    navigate(q.trim() ? `/shop?q=${encodeURIComponent(q)}` : "/shop", { replace: true });

  // The full cart page owns checkout; keep the overlay drawer from stacking on it.
  useEffect(() => { if (location.pathname === "/cart") closeCart(); }, [location.pathname, closeCart]);

  const onBag = () => { if (location.pathname === "/cart") navigate("/cart"); else openCart(); };

  return (
    <>
      <Nav
        scrolled={!onGallery}
        bagCount={commerce.count}
        wishCount={wish.length}
        onNav={(target) => { if (target === "list") navigate("/shop"); else if (target === "gallery") navigate("/"); }}
        onBag={onBag}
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

      <CartDrawer />
    </>
  );
}
