"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { useApp } from "./Providers";

export default function NewsUpdateChecker({ currentAt }) {
  const pathname = usePathname();
  const { notify } = useApp();
  const [available, setAvailable] = useState(false);
  const notifiedRef = useRef(false);

  const tryLocalNotification = useCallback(async () => {
    if (notifiedRef.current || !("Notification" in window) || Notification.permission !== "granted") return;
    try {
      const reg0 = await navigator.serviceWorker.ready;
      const existing = await reg0.pushManager.getSubscription();
      if (existing) { notifiedRef.current = true; return; }
    } catch (_) {}
    notifiedRef.current = true;
    const options = {
      body: "Gündem güncellendi. Okumak için uygulamaya dönün.",
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: "forzax-new-news"
    };
    try {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification("ForzaX — Yeni haberler var", options);
    } catch (_) {
      try { new Notification("ForzaX — Yeni haberler var", options); } catch (_) {}
    }
  }, []);

  const check = useCallback(async () => {
    if (!notify || available || !currentAt) return;
    try {
      const response = await fetch("/news.json", { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      const nextAt = data?.generatedAt || "";
      if (nextAt && new Date(nextAt).getTime() > new Date(currentAt).getTime()) {
        void tryLocalNotification();
        setAvailable(true);
      }
    } catch (_) { /* çevrimdışıysa sessizce geç */ }
  }, [available, currentAt, notify, tryLocalNotification]);

  useEffect(() => {
    if (!currentAt || !notify) return;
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
  }, [check, currentAt, notify]);

  if (!notify || !available || pathname?.startsWith("/haber/")) return null;

  return (
    <div className="update-pill" role="status" aria-live="polite">
      <span><Icon name="i-bolt" small /> Yeni haberler yayınlandı</span>
      <button type="button" onClick={() => window.location.reload()}>Yenile</button>
    </div>
  );
}
