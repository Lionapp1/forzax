"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { mergeArticles, subscribeNotifs, unreadCount } from "../lib/notifications";
import Icon from "./Icon";
import ArticleBack from "./ArticleBack";

const NAV = [["/", "Ana Sayfa", "i-home"], ["/kesfet", "Keşfet", "i-search"], ["/kadro", "Kadro", "i-shield"], ["/kategori/transfer", "Transfer", "i-swaps"], ["/kategori/u19", "U19", "i-star"], ["/ayarlar", "Ayarlar", "i-settings"]];
const PAGE_TITLES = {
  "/kesfet": "Keşfet",
  "/kadro": "Kadro & Yönetim",
  "/ayarlar": "Ayarlar",
  "/fikstur": "Fikstür & Puan Durumu",
  "/bildirimler": "Bildirimler"
};

export default function TopBar({ initialNotifs = null }) {
  const rawPath = usePathname() || "/";

  const rawArticleId = rawPath.startsWith("/haber/") ? rawPath.split("/")[2] || "" : "";
  let articleId = "";
  try { articleId = decodeURIComponent(rawArticleId); } catch (_) { articleId = rawArticleId; }
  const isArticle = Boolean(articleId);
  const pageTitle = PAGE_TITLES[rawPath] || "";
  const parentHref =
    rawPath.startsWith("/kategori") || rawPath.startsWith("/kayitli") || rawPath.startsWith("/arama")
      ? "/kesfet"
      : ["/hakkimizda", "/iletisim", "/gizlilik-politikasi", "/kullanim-sartlari", "/bildirimler"].includes(rawPath)
        ? "/ayarlar"
        : "";
  const showSearch = !isArticle && !rawPath.startsWith("/arama");
  const [badge, setBadge] = useState(0);
  const interactedRef = useRef(false);

  useEffect(() => {
    if (initialNotifs) {
      try { mergeArticles(initialNotifs); } catch (_) {}
    }
    const sync = () => setBadge(unreadCount());
    sync();
    const unsub = subscribeNotifs(sync);
    const markInteracted = () => { interactedRef.current = true; };
    window.addEventListener("pointerdown", markInteracted, { once: true });
    return () => { unsub(); window.removeEventListener("pointerdown", markInteracted); };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.next_public_supabase_url || "https://uojlggrggfamzypwqxfn.supabase.co").trim().replace(/\s+/g, "").replace(/\/+$/, "");
    const anon = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.next_public_supabase_anon_key || "sb_publishable_LDgojJT6g82kctRVAHb3VQ_gVn_bFn-").trim().replace(/\s+/g, "");
    if (!url || !anon) return;
    const runMerge = async () => {
      try {
        const res = await fetch(`${url}/rest/v1/articles?select=id,title,date&order=date.desc&limit=15`, {
          headers: { apikey: anon, Authorization: `Bearer ${anon}` }
        });
        if (!res.ok || cancelled) return;
        const rows = await res.json();
        const added = mergeArticles(rows);
        if (added > 0 && interactedRef.current) {
          try { navigator.vibrate?.(180); } catch (_) {}
          try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) {
              const ctx = new Ctx();
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = "sine";
              osc.frequency.value = 880;
              gain.gain.setValueAtTime(0.06, ctx.currentTime);
              gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
              osc.connect(gain).connect(ctx.destination);
              osc.start();
              osc.stop(ctx.currentTime + 0.36);
            }
          } catch (_) {}
        }
      } catch (_) {}
    };
    runMerge();
    const interval = setInterval(() => { if (!cancelled) runMerge(); }, 60000);
    return () => { cancelled = true; clearInterval(interval); };
  }, [rawPath]);
  const active = isArticle ? "/" : rawPath;

  return (
    <header className={"topbar" + (isArticle ? " topbar-article" : "")}>
      <div className="topbar-in">
        {isArticle ? (
          <ArticleBack fallbackHref="/" />
        ) : parentHref ? (
          <>
            <Link className="art-back" href={parentHref} aria-label="Geri dön">
              <Icon name="i-back" small /> Geri
            </Link>
            {pageTitle ? <h1 className="topbar-title">{pageTitle}</h1> : null}
          </>
        ) : pageTitle ? (
          <h1 className="topbar-title">{pageTitle}</h1>
        ) : (
          <Link className="brand" href="/" aria-label="ForzaX ana sayfa">
            Forza<span className="brand-x">X</span>
          </Link>
        )}
        {!isArticle && (
          <nav className="nav" aria-label="Ana menü">
            {NAV.map(([href, label, icon]) => (
              <Link key={href} className={active === href ? "on" : ""} href={href}><Icon name={icon} small />{label}</Link>
            ))}
          </nav>
        )}
        <div className="grow" />
        {!isArticle && rawPath === "/" && (
          <Link className="iconbtn top-bell" href="/bildirimler" aria-label="Bildirimler">
            <Icon name="i-bell" />
            {badge > 0 && <span className="bell-badge" aria-label={`${badge} okunmamış bildirim`}>{badge > 9 ? "9+" : badge}</span>}
          </Link>
        )}
        {showSearch && (
          <Link className="iconbtn top-only" href="/arama" aria-label="Haber ara">
            <Icon name="i-search" />
          </Link>
        )}
      </div>
    </header>
  );
}
