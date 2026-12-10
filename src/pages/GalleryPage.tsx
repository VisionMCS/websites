import React, { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Gui from "../components/Gui";
import GalleryCanvas from "../components/GalleryCanvas";
import type { OpenRect } from "../components/ProductPage";
import { useGallery } from "../hooks/useGallery";
import { useI18n } from "../i18n";

/**
 * Home route "/" — the immersive WebGL ring-corridor gallery.
 * 首页 "/" —— 沉浸式 WebGL 环形回廊画廊。
 *
 * This is the only route that mounts the three.js engine. Clicking a focused
 * print navigates to its detail page; the pill / hint / arrows stay here.
 */
export default function GalleryPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [mode, setMode] = useState("walk");
  const [pill, setPill] = useState({ x: 0, y: 0, show: false });
  const interactiveRef = useRef(true);

  const onState = useCallback((s: { mode?: string }) => { if (s.mode) setMode(s.mode); }, []);
  // Focus glide happens first (engine owns it); open detail on the focused print.
  const onOpenPrint = useCallback((_gi: number, _rect: OpenRect, pi: number) => {
    setPill((p) => ({ ...p, show: false }));
    navigate(`/print/${pi}`);
  }, [navigate]);
  const onEscape = useCallback(() => {
    if (engineRef.current && engineRef.current.mode === "focus") engineRef.current.stepBack();
  }, []);

  const { engineRef, canvasRef, galleryRef } = useGallery({
    onState,
    onOpenPrint,
    onEscape,
    isInteractive: () => interactiveRef.current,
    onShowPill: (x, y) => setPill({ x, y, show: true }),
    onHidePill: () => setPill((p) => (p.show ? { ...p, show: false } : p)),
  });

  return (
    <>
      <GalleryCanvas canvasRef={canvasRef} galleryRef={galleryRef} />
      <Gui mode={mode}
        onPrev={() => engineRef.current && engineRef.current.snap(1)}
        onNext={() => engineRef.current && engineRef.current.snap(-1)}
        onList={() => navigate("/shop")}
        onEnter={() => navigate("/shop")} />
      <div className="pill" style={{ left: pill.x, top: pill.y, opacity: pill.show ? 1 : 0 }}
        onClick={() => { const e = engineRef.current; if (e && e.focused) navigate(`/print/${e.groups[e.focused.gi].pi}`); }}>{t.pill}</div>
    </>
  );
}
