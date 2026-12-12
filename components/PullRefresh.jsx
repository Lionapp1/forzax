"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const MAX_H = 44;
const READY_H = 30;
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
      if (d > 0) setPull(Math.min(d * 0.45, MAX_H));
    };
    const onEnd = () => {
      const d = deltaRef.current;
      startY.current = null;
      deltaRef.current = 0;
      if (d * 0.45 >= READY_H && !busy) {
        setBusy(true);
        setPull(MAX_H);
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

  if (!enabled) return null;
  const progress = Math.min(1, pull / READY_H);
  const ready = progress >= 1;
  const height = busy ? MAX_H : pull;
  const showText = pull > 10 || busy;

  return (
    <div
      className={"pull-bar" + (busy || pull === 0 ? " settling" : "")}
      style={{ height }}
      aria-hidden="true"
    >
      <span className="pull-line" style={{ width: `${progress * 100}%` }} />
      <div className="pull-bar-inner" style={{ opacity: showText ? 1 : 0 }}>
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
        <span className="pull-label">{busy ? "Yenileniyor" : ready ? "Bırak" : "Yenilemek için çek"}</span>
      </div>
    </div>
  );
}
