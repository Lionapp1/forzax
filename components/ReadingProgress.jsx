"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ReadingProgress() {
  const path = usePathname() || "/";
  useEffect(() => {
    const bar = document.getElementById("progress");
    if (!bar) return;
    const fn = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = path.startsWith("/haber/") && max > 0 ? (window.scrollY / max * 100) + "%" : "0";
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    window.addEventListener("resize", fn);
    return () => {
      window.removeEventListener("scroll", fn);
      window.removeEventListener("resize", fn);
    };
  }, [path]);
  return <div className="progress" id="progress" aria-hidden="true" />;
}
