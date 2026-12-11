"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import ArticleBack from "./ArticleBack";

const NAV = [["/", "Ana sayfa"], ["/kesfet", "Keşfet"], ["/kategori/transfer", "Transfer"], ["/kategori/mac", "Maç"], ["/kategori/gundem", "Gündem"], ["/kategori/u19", "U19"]];
const PAGE_TITLES = {
  "/ayarlar": "Okuma ayarları",
  "/arama": "Ara",
  "/kesfet": "Keşfet",
  "/reels": "Reels"
};

export default function TopBar() {
  const rawPath = usePathname() || "/";

  const rawArticleId = rawPath.startsWith("/haber/") ? rawPath.split("/")[2] || "" : "";
  let articleId = "";
  try { articleId = decodeURIComponent(rawArticleId); } catch (_) { articleId = rawArticleId; }
  const isArticle = Boolean(articleId);
  const pageTitle = PAGE_TITLES[rawPath] || "";
  const showSearch = !isArticle && rawPath !== "/arama";
  const showSettings = !isArticle && rawPath !== "/ayarlar";
  const active = isArticle ? "/" : rawPath;

  if (rawPath === "/reels") return null;

  return (
    <header className={"topbar" + (isArticle ? " topbar-article" : "")}>
      <div className="topbar-in">
        {isArticle ? (
          <ArticleBack fallbackHref="/" />
        ) : pageTitle ? (
          <h1 className="topbar-title">{pageTitle}</h1>
        ) : (
          <Link className="brand" href="/" aria-label="ForzaX ana sayfa">
            Forza<span className="brand-x">X</span>
          </Link>
        )}
        {!isArticle && (
          <nav className="nav" aria-label="Ana menü">
            {NAV.map(([href, label]) => (
              <Link key={href} className={active === href ? "on" : ""} href={href}>{label}</Link>
            ))}
          </nav>
        )}
        <div className="grow" />
        {showSearch && (
          <Link className="iconbtn top-only" href="/arama" aria-label="Haber ara">
            <Icon name="i-search" />
          </Link>
        )}
        {showSettings && (
          <Link className="iconbtn top-only" href="/ayarlar" aria-label="Okuma ayarları">
            <Icon name="i-settings" />
          </Link>
        )}
      </div>
    </header>
  );
}
