"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import ArticleBack from "./ArticleBack";

const NAV = [["/", "Ana Sayfa"], ["/kahramanlar", "Keşfet"], ["/sohbet", "Sohbet"], ["/reels", "Reels"], ["/kahramanlar#emblemler", "Emblemler"], ["/esyalar", "Eşyalar"], ["/profil", "Profil"]];
const PAGE_TITLES = {
  "/kahramanlar": "Keşfet",
  "/esyalar": "Eşyalar",
  "/sohbet": "Sohbet",
  "/profil": "Profil",
  "/reels": "Reels"
};

export default function TopBar() {
  const rawPath = usePathname() || "/";

  const rawArticleId = rawPath.startsWith("/haber/") ? rawPath.split("/")[2] || "" : "";
  let articleId = "";
  try { articleId = decodeURIComponent(rawArticleId); } catch (_) { articleId = rawArticleId; }
  const isArticle = Boolean(articleId);
  const pageTitle = PAGE_TITLES[rawPath] || "";
  const showSearch = !isArticle && !rawPath.startsWith("/kahraman");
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
          <Link className="iconbtn top-only" href="/kahramanlar" aria-label="Kahraman ara">
            <Icon name="i-search" />
          </Link>
        )}
      </div>
    </header>
  );
}
