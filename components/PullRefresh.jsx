"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const THRESHOLD = 72;

export default function PullRefresh() {
  const router = useRouter();
  const pathname = usePathname();
  const enabled = pathname === "/" || pathname === "/kesfet";
  const [pull, setPull] = useState(0);
  const [busy, setBusy] = useState(false);
  const startY = useRef(null);
  const deltaRef = useRef(0);

  useEffect(() => {
    if (!enabled || !("ontouchstart" in window)) return;

    const onStart = e => {
      if (window.scrollY > 0) return;
      if (document.querySelector(".story-viewer")) return;
      startY.current = e.touches[0].clientY;
      deltaRef.current = 0;
    };
    const onMove = e => {
      if (startY.current === null) return;
      if (window.scrollY > 0) { startY.current = null; setPull(0); return; }
      const d = e.touches[0].clientY - startY.current;
      deltaRef.current = d;
      if (d > 0) setPull(Math.min(d * 0.45, THRESHOLD + 12));
    };
    const onEnd = () => {
      const d = deltaRef.current;
      startY.current = null;
      deltaRef.current = 0;
      if (d * 0.55 >= THRESHOLD * 0.75 && !busy) {
        setBusy(true);
        setPull(THRESHOLD);
        router.refresh();
        setTimeout(() => { setBusy(false); setPull(0); }, 900);
      } else {
        setPull(0);
      }
    };

    document.addEventListener("touchstart", onStart, { passive: true });
    document.addEventListener("touchmove", onMove, { passive: true });
    document.addEventListener("touchend", onEnd, { passive: true });
    document.addEventListener("touchcancel", onEnd, { passive: true });
    return () => {
      document.removeEventListener("touchstart", onStart);
      document.removeEventListener("touchmove", onMove);
      document.removeEventListener("touchend", onEnd);
      document.removeEventListener("touchcancel", onEnd);
    };
  }, [busy, router, enabled]);

  if (!enabled || (!pull && !busy)) return null;
  const progress = Math.min(1, pull / THRESHOLD);
  const y = busy ? 10 : pull * 0.16;
  const scale = busy ? 1 : 0.86 + progress * 0.12;

  return (
    <div
      className="pull-claw"
      style={{ transform: `translate(-50%, ${y}px) scale(${scale})`, opacity: busy ? 1 : Math.min(1, pull / 26) }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        className={busy ? "spin" : ""}
        style={busy ? undefined : { transform: `rotate(${progress * 270}deg)` }}
      >
        <path d="M11 5 C16 13 16 23 11 31" />
        <path d="M18 3.5 C23 13 23 23 18 32.5" />
        <path d="M25 5 C30 13 30 23 25 31" />
      </svg>
    </div>
  );
}
