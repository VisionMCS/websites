import React from "react";

export default function GalleryCanvas({ canvasRef, galleryRef }: { canvasRef: React.RefObject<HTMLCanvasElement | null>; galleryRef: React.RefObject<HTMLElement | null> }) {
  return (
    <main id="gallery" ref={galleryRef}>
      <canvas id="gl" ref={canvasRef} />
      <div id="veil" />
    </main>
  );
}
