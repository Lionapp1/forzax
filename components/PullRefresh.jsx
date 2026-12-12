"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const THRESHOLD = 72;
const CIRC = 2 * Math.PI * 11;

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
      if (d > 0) setPull(Math.min(d * 0.55, THRESHOLD + 18));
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
  const ready = progress >= 0.75;
  const height = busy ? 56 : Math.max(0, pull * 0.72);

  return (
    <div className="pull-bar" style={{ height }} aria-hidden="true">
      <div className="pull-bar-inner">
        <svg className="pull-ring" viewBox="0 0 28 28">
          <circle className="pull-ring-bg" cx="14" cy="14" r="11" />
          <circle
            className={"pull-ring-fg" + (busy ? " spin" : "")}
            cx="14"
            cy="14"
            r="11"
            strokeDasharray={CIRC}
            strokeDashoffset={busy ? CIRC * 0.3 : CIRC * (1 - progress)}
          />
        </svg>
        <span className="pull-label">{busy ? "Yenileniyor" : ready ? "Bırak, yenile" : "Yenilemek için çek"}</span>
      </div>
    </div>
  );
}
