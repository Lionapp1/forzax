"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const THRESHOLD = 72;

export default function PullRefresh() {
  const router = useRouter();
  const [pull, setPull] = useState(0);
  const [busy, setBusy] = useState(false);
  const startY = useRef(null);
  const deltaRef = useRef(0);

  useEffect(() => {
    if (!("ontouchstart" in window)) return;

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
  }, [busy, router]);

  if (!pull && !busy) return null;
  const ready = pull >= THRESHOLD * 0.75 || busy;
  return (
    <div
      className="pull-ind"
      style={{ transform: `translate(-50%, ${pull - 54}px)`, opacity: pull > 6 || busy ? 1 : 0 }}
      aria-hidden="true"
    >
      <span className={"pull-spin" + (busy || ready ? " fast" : "")} />
    </div>
  );
}
