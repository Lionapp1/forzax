"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

export default function TopBar() {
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
        {showSearch && (
          <Link className="iconbtn top-only" href="/arama" aria-label="Haber ara">
            <Icon name="i-search" />
          </Link>
        )}
      </div>
    </header>
  );
}
