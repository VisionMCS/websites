import React, { useCallback, useRef, useState } from "react";
import Nav from "./components/Nav";
import Gui from "./components/Gui";
import GalleryCanvas from "./components/GalleryCanvas";
import ProductPage from "./components/ProductPage";
import type { OpenRect } from "./components/ProductPage";
import BagDrawer from "./components/BagDrawer";
import ListView from "./components/ListView";
import WishlistPanel from "./components/WishlistPanel";
import { useGallery } from "./hooks/useGallery";
import { useI18n } from "./i18n";
import { RM } from "./data/gallery";
import type { BagItem } from "./data/gallery";
import { mergeBag } from "./utils/bag";

export default function App() {
  const { wish, t } = useI18n();
  const [mode, setMode] = useState<string>("walk");
  const [listOpen, setListOpen] = useState(false);
  const [pageOpen, setPageOpen] = useState(false);
  const [curPi, setCurPi] = useState(0);
  const [openRect, setOpenRect] = useState<OpenRect | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [bag, setBag] = useState<BagItem[]>([]);
  const [pill, setPill] = useState({ x: 0, y: 0, show: false });

  const interactiveRef = useRef(true);
  const curPiRef = useRef(0);
  interactiveRef.current = !pageOpen && !listOpen;
  curPiRef.current = curPi;

  const onState = useCallback((s: { mode?: string }) => { if (s.mode) setMode(s.mode); }, []);

  const showGallery = useCallback(() => {
    setPill((p) => ({ ...p, show: false }));
    setListOpen(false); setPageOpen(false);
    if (engineRef.current && engineRef.current.introDone) engineRef.current.focusOn(engineRef.current.findOuterCopyFor(curPiRef.current));
  }, []);
  const showList = useCallback(() => {
    setPill((p) => ({ ...p, show: false }));
    setListOpen(true); setPageOpen(false);
  }, []);
  const closePage = useCallback(() => {
    setPageOpen(false);
    if (engineRef.current && engineRef.current.mode === "focus") engineRef.current.stepBack();
  }, []);
  const openPrintByPi = useCallback((pi: number) => {
    const gi = engineRef.current!.findOuterCopyFor(pi);
    setOpenRect(engineRef.current!.projectRect(gi));
    setCurPi(pi); curPiRef.current = pi;
    setPageOpen(true);
  }, []);
  const openFromList = useCallback((pi: number) => {
    showGallery();
    setTimeout(() => openPrintByPi(pi), RM ? 0 : 320);
  }, [showGallery, openPrintByPi]);
  const onOpenPrint = useCallback((gi: number, rect: OpenRect) => {
    const pi = engineRef.current!.groups[gi].pi;
    setPill((p) => ({ ...p, show: false }));
    setCurPi(pi); curPiRef.current = pi;
    setOpenRect(rect);
    setPageOpen(true); setListOpen(false);
  }, []);
  const onSearch = useCallback((q: string) => {
    setQuery(q);
    if (q.trim()) { setPill((p) => ({ ...p, show: false })); setListOpen(true); setPageOpen(false); }
  }, []);
  const onEscape = useCallback(() => {
    if (drawerOpen) setDrawerOpen(false);
    else if (wishOpen) setWishOpen(false);
    else if (pageOpen) closePage();
    else if (listOpen) showGallery();
    else if (engineRef.current && engineRef.current.mode === "focus") engineRef.current.stepBack();
  }, [drawerOpen, wishOpen, pageOpen, listOpen, closePage, showGallery]);

  const { engineRef, canvasRef, galleryRef } = useGallery({
    onState,
    onOpenPrint,
    onEscape,
    isInteractive: () => interactiveRef.current,
    onShowPill: (x, y) => setPill({ x, y, show: true }),
    onHidePill: () => setPill((p) => (p.show ? { ...p, show: false } : p)),
  });

  const addToBag = useCallback((item: { i: number; size: string; frame: string; qty: number }) => {
    setBag((prev) => mergeBag(prev, item));
    setDrawerOpen(true);
  }, []);
  const inc = useCallback((ix: number) => setBag((b) => b.map((x, k) => (k === ix ? { ...x, qty: Math.min(9, x.qty + 1), new: false } : x))), []);
  const dec = useCallback((ix: number) => setBag((b) => b.flatMap((x, k) => (k === ix ? (x.qty <= 1 ? [] : [{ ...x, qty: x.qty - 1, new: false }]) : [x]))), []);
  const del = useCallback((ix: number) => setBag((b) => b.filter((_, k) => k !== ix)), []);

  const bagCount = bag.reduce((s, x) => s + x.qty, 0);
  const scrolled = pageOpen || listOpen;
  const guiHidden = pageOpen || listOpen;

  return (
    <>
      <Nav scrolled={scrolled} bagCount={bagCount} wishCount={wish.length}
        onNav={(target) => { if (target === "gallery") showGallery(); else if (target === "list") showList(); }}
        onBag={() => setDrawerOpen(true)}
        onLogo={showGallery}
        onSearch={onSearch}
        onOpenWishlist={() => setWishOpen(true)} />

      <GalleryCanvas canvasRef={canvasRef} galleryRef={galleryRef} />

      <Gui mode={mode} hidden={guiHidden} listOn={listOpen}
        onPrev={() => engineRef.current && engineRef.current.snap(1)}
        onNext={() => engineRef.current && engineRef.current.snap(-1)}
        onGallery={showGallery}
        onList={showList}
        onEnter={showList} />

      <div className="pill" style={{ left: pill.x, top: pill.y, opacity: pill.show ? 1 : 0 }}>{t.pill}</div>

      {pageOpen && <ProductPage printIndex={curPi} openRect={openRect}
        onClose={closePage}
        onOpenPrint={openPrintByPi}
        onAddToBag={addToBag} />}

      <ListView open={listOpen} onOpenPrint={openFromList} query={query} />

      <WishlistPanel open={wishOpen} onClose={() => setWishOpen(false)} onOpenPrint={openFromList} />

      {(drawerOpen || wishOpen) && (
        <div className="drawer-backdrop" onClick={() => { setDrawerOpen(false); setWishOpen(false); }} />
      )}

      <BagDrawer bag={bag} open={drawerOpen} onClose={() => setDrawerOpen(false)}
        onInc={inc} onDec={dec} onDel={del} />
    </>
  );
}
