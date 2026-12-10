"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

export default function NewsUpdateChecker({ currentAt }) {
  const pathname = usePathname();
  const [available, setAvailable] = useState(false);

  const check = useCallback(async () => {
    if (available || !currentAt) return;
    try {
      const response = await fetch("/news.json", { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      const nextAt = data?.generatedAt || "";
      if (nextAt && new Date(nextAt).getTime() > new Date(currentAt).getTime()) setAvailable(true);
    } catch (_) { /* çevrimdışıysa sessizce geç */ }
  }, [available, currentAt]);

  useEffect(() => {
    if (!currentAt) return;
    const initial = setTimeout(check, 5000);
    const interval = setInterval(check, 180000);
    const onVisible = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [check, currentAt]);

  if (!available || pathname?.startsWith("/haber/")) return null;

  return (
    <div className="update-pill" role="status" aria-live="polite">
      <span><Icon name="i-bolt" small /> Yeni haberler yayınlandı</span>
      <button type="button" onClick={() => window.location.reload()}>Yenile</button>
    </div>
  );
}
