"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const AppCtx = createContext(null);
export function useApp() {
  const v = useContext(AppCtx);
  if (!v) throw new Error("Providers bulunamadı");
  return v;
}

export default function Providers({ children }) {
  const [theme, setTheme] = useState("system");
  const [serif, setSerif] = useState(true);
  const [fs, setFs] = useState(19);
  const [notify, setNotify] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const [systemDark, setSystemDark] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [ready, setReady] = useState(false);
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      // Kaldirilan ozelliklerin eski verileri (sohbet/reels gibi) bir kez temizlenir
      ["forzax.chat", "forzax.reelLikes"].forEach(k => localStorage.removeItem(k));
    } catch (_) {}
    try {
      const s = JSON.parse(localStorage.getItem("forzax.set") || "{}");
      if (["system", "light", "dark"].includes(s.theme)) setTheme(s.theme);
      if (typeof s.serif === "boolean") setSerif(s.serif);
      if (typeof s.fs === "number") setFs(Math.min(23, Math.max(15, s.fs)));
      if (typeof s.notify === "boolean") setNotify(s.notify);
      const b = JSON.parse(localStorage.getItem("forzax.bm") || "[]");
      if (Array.isArray(b)) setBookmarks(b);
    } catch (_) { /* bozuk kayıt varsa varsayılanlarla devam */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("forzax.set", JSON.stringify({ theme, serif, fs, notify }));
      localStorage.setItem("forzax.bm", JSON.stringify(bookmarks));
    } catch (_) { /* depolama kapalıysa oturum içi durumla devam et */ }
  }, [ready, theme, serif, fs, notify, bookmarks]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme:dark)");
    setSystemDark(mq.matches);
    const fn = e => setSystemDark(e.matches);
    if (mq.addEventListener) mq.addEventListener("change", fn);
    else if (mq.addListener) mq.addListener(fn);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", fn);
      else if (mq.removeListener) mq.removeListener(fn);
    };
  }, []);

  const dark = theme === "dark" || (theme === "system" && systemDark);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? "#171114" : "#faf5ec";
  }, [dark]);

  useEffect(() => {
    // Basili tutma/sag tik menuleri ve metin secimi her yerde kapali; yalnizca yazma alanlari haric
    const allowedSelector = "input, textarea, [contenteditable]";
    const preventContextMenu = event => {
      if (!event.target.closest?.(allowedSelector)) event.preventDefault();
    };
    const preventDrag = event => {
      if (!event.target.closest?.(allowedSelector)) event.preventDefault();
    };
    const preventSelect = event => {
      if (!event.target.closest?.(allowedSelector)) event.preventDefault();
    };
    document.addEventListener("contextmenu", preventContextMenu);
    document.addEventListener("dragstart", preventDrag);
    document.addEventListener("selectstart", preventSelect);
    return () => {
      document.removeEventListener("contextmenu", preventContextMenu);
      document.removeEventListener("dragstart", preventDrag);
      document.removeEventListener("selectstart", preventSelect);
    };
  }, []);

  const toast = useCallback(msg => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2200);
  }, []);

  const has = useCallback(id => bookmarks.indexOf(id) >= 0, [bookmarks]);
  const toggle = useCallback(id => {
    const on = bookmarks.indexOf(id) < 0;
    setBookmarks(list => on ? list.concat(id) : list.filter(x => x !== id));
    toast(on ? "Haber kaydedildi" : "Kayıt kaldırıldı");
    return on;
  }, [bookmarks, toast]);
  const clearBookmarks = useCallback(() => { setBookmarks([]); toast("Tüm kayıtlar silindi"); }, [toast]);

  const value = useMemo(() => ({
    theme, setTheme, serif, setSerif, fs, setFs, notify, setNotify,
    dark, bookmarks, has, toggle, clearBookmarks,
    toastMsg, toast
  }), [theme, serif, fs, notify, dark, bookmarks, has, toggle, clearBookmarks, toastMsg, toast]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
