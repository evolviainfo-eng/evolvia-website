"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Work } from "./works";

/** Holds the picture and starts the player on it. Without WebGL or script the
 *  poster behind the canvas stays. */
export function Stage({ dir, player, className, children }: { dir: string; player: Work["player"]; className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (started.current || !root.current) return;
    started.current = true;
    const el = root.current;
    import("./player.js").then((m) => m.start(el, { ...player, dir })).catch(() => el.setAttribute("data-state", "still"));
  }, [dir, player]);
  return (
    <div ref={root} className={className} data-tone="light" data-finale={player.finale}>
      {children}
    </div>
  );
}
