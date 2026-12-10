import React from "react";

interface Props { mode: string; hidden: boolean; listOn: boolean; onPrev: () => void; onNext: () => void; onGallery: () => void; onList: () => void; onEnter: () => void }

export default function Gui({ mode, hidden, listOn, onPrev, onNext, onGallery, onList, onEnter }: Props) {
  const focus = mode === "focus";
  return (
    <div className={"gui" + (hidden ? " hide" : "")} id="gui">
      <div className="arrows">
        <button aria-label="Previous" onClick={onPrev}><svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg></button>
        <button aria-label="Next" onClick={onNext}><svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></button>
      </div>
      <div className="hint">
        <span className="ln"><i className="in">{focus ? "Click the painting to open it" : "Scroll or drag to walk round"}</i></span>
        <span className="ln"><i className="in">{focus ? "Esc or click away to step back" : "Click a painting to look closer"}</i></span>
      </div>
      <div className="toggle">
        <button className={listOn ? "" : "on"} onClick={onGallery}>GALLERY</button>
        <button className={listOn ? "on" : ""} onClick={onList}>LIST</button>
      </div>
      <div className="caption">
        <div className="kicker"><i className="in">YOU ARE WALKING PAST</i></div>
        <span className="hl-mask"><i className="in"><h1 className="headline">HAUNTED HALL</h1></i></span>
        <button className="enterlink" id="enterLink" onClick={onEnter}><i>ENTER THE COLLECTION →</i></button>
      </div>
    </div>
  );
}
