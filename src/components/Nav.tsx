import React from "react";

interface Props { scrolled: boolean; bagCount: number; onNav: (t: string) => void; onBag: () => void; onLogo: () => void }

export default function Nav({ scrolled, bagCount, onNav, onBag, onLogo }: Props) {
  const link = (t: string, label: string) => (
    <a href="#" onClick={(e) => { e.preventDefault(); onNav(t); }}><span>{label}</span></a>
  );
  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="logo" onClick={onLogo}><span>Lanterns</span></div>
      <nav className="links">
        {link("gallery", "Index")}
        {link("list", "Shop")}
        {link("noop", "Info")}
        {link("noop", "Auctions")}
        {link("noop", "Help")}
      </nav>
      <div className="right">
        <button className="search" aria-label="Search">
          <span className="mag">Search…</span>
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16" y2="16" /></svg>
          <kbd>⌘K</kbd>
        </button>
        <button className="cur" aria-label="Currency">USD
          <svg viewBox="0 0 12 12"><polyline points="2 4 6 8 10 4" fill="none" stroke="var(--ink)" strokeWidth="1.4" /></svg>
        </button>
        <div className="icons">
          <button className="acc2" aria-label="Account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg></button>
          <button className="heart" aria-label="Wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-9.5-9C1 8 3 5 6 5c2 0 3 1 6 4 3-3 4-4 6-4 3 0 5 3 3.5 6-2.5 4.5-9.5 9-9.5 9z" /></svg></button>
          <button aria-label="Bag" onClick={onBag}><svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg><span className={"badge" + (bagCount > 0 ? " on" : "")}>{bagCount}</span></button>
        </div>
      </div>
    </header>
  );
}
