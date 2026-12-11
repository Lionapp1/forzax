"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function RouteView({ children }) {
  const path = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    try { sessionStorage.setItem("forzax.inapp", "1"); } catch (_) {}
  }, [path]);

  return <div key={path} className="view">{children}</div>;
}
