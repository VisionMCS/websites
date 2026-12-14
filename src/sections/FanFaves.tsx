import { useRef, useState } from "react";
import { site, asset } from "../content";
import type { SiteContent } from "../content/types";
import { VideoLightbox } from "./VideoLightbox";

type Item = SiteContent["fanFaves"]["items"][number];

// A single preview card that plays ONLY while hovered (or keyboard-focused) and
// pauses back to its cover frame on leave. No viewport-based autoplay, so cards
// never play all at once. 仅在鼠标悬停（或键盘获焦）时播放，移开即暂停回封面；
// 取消进入视口自动播放，避免多张视频同时起播。
function FaveCard({
  item,
  index,
  onOpen,
}: {
  item: Item;
  index: number;
  onOpen: (index: number) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => {});
  };
  const stop = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };
  return (
    <button
      type="button"
      className="fanfave-card"
      onClick={() => onOpen(index)}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      aria-label={`${site.fanFaves.watchLabel}: ${item.label}`}
    >
      <video
        className="fanfave-video"
        ref={videoRef}
        src={item.video}
        poster={asset(item.image)}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <span className="fanfave-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22">
          <path d="M8 5v14l11-7z" fill="currentColor" />
        </svg>
      </span>
      <span className="fanfave-watch">{site.fanFaves.watchLabel}</span>
      <span className="fanfave-label">{item.label}</span>
    </button>
  );
}

// Horizontal video carousel that previews on hover and opens the layered player
// on click, echoing the reference "Holiday fan-faves".
// 横向视频轮播：悬停预览、点击进入层级播放器，呼应参考站 "Holiday fan-faves"。
export function FanFaves() {
  const items = site.fanFaves.items;
  const trackRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const scrollBy = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".fanfave-card");
    const step = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };
  const step = (direction: number) =>
    setOpen((current) =>
      current === null
        ? current
        : (current + direction + items.length) % items.length,
    );
  return (
    <section className="fanfaves section" aria-labelledby="fanfaves-title">
      <div className="container">
        <div className="section-head-center">
          <p className="eyebrow">{site.fanFaves.eyebrow}</p>
          <h2 id="fanfaves-title">{site.fanFaves.title}</h2>
          <p className="fanfaves-desc">{site.fanFaves.description}</p>
        </div>
        <div className="fanfaves-shell">
          <div className="fanfaves-track" ref={trackRef}>
            {items.map((item, index) => (
              <FaveCard item={item} index={index} onOpen={setOpen} key={index} />
            ))}
          </div>
          <button
            type="button"
            className="fanfaves-arrow fanfaves-prev"
            onClick={() => scrollBy(-1)}
            aria-label={site.fanFaves.prevLabel}
          >
            ‹
          </button>
          <button
            type="button"
            className="fanfaves-arrow fanfaves-next"
            onClick={() => scrollBy(1)}
            aria-label={site.fanFaves.nextLabel}
          >
            ›
          </button>
        </div>
      </div>
      {open !== null && (
        <VideoLightbox
          items={items}
          index={open}
          onClose={() => setOpen(null)}
          onStep={step}
        />
      )}
    </section>
  );
}
