import React, { useLayoutEffect, useRef } from "react";
import { applyCropToEl } from "../utils/crop";

// A single print cropped out of the shared contact sheet (never sliced / re-hosted).
export default function PrintTile({ i, className = "", style, ...rest }: { i: number; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    applyCropToEl(ref.current, i);
    const onR = () => applyCropToEl(ref.current, i);
    addEventListener("resize", onR);
    return () => removeEventListener("resize", onR);
  }, [i]);
  return <div ref={ref} className={className} style={style} />;
}
