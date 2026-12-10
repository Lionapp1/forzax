"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import ArticleBack from "./ArticleBack";
import BookmarkButton from "./BookmarkButton";

const NAV = [["/", "Ana sayfa"], ["/kesfet", "Keşfet"], ["/kategori/transfer", "Transfer"], ["/kategori/mac", "Maç"], ["/kategori/gundem", "Gündem"]];

export default function TopBar() {
  const rawPath = usePathname() || "/";

  const rawArticleId = rawPath.startsWith("/haber/") ? rawPath.split("/")[2] || "" : "";
  let articleId = "";
  try { articleId = decodeURIComponent(rawArticleId); } catch (_) { articleId = rawArticleId; }
  const isArticle = Boolean(articleId);
  const active = isArticle ? "/" : rawPath;

  return (
    <header className={"topbar" + (isArticle ? " topbar-article" : "")}>
      <div className="topbar-in">
        {isArticle ? (
          <ArticleBack fallbackHref="/" />
        ) : (
          <>
            <Link className="brand" href="/" aria-label="ForzaX ana sayfa">
              Forza<span className="brand-x">X</span>
            </Link>
            <nav className="nav" aria-label="Ana menü">
              {NAV.map(([href, label]) => (
                <Link key={href} className={active === href ? "on" : ""} href={href}>{label}</Link>
              ))}
            </nav>
          </>
        )}
        <div className="grow" />
        {isArticle ? (
          <BookmarkButton id={articleId} />
        ) : (
          <>
            <Link className="iconbtn top-only" href="/arama" aria-label="Haber ara">
              <Icon name="i-search" />
            </Link>
            <Link className="iconbtn top-only" href="/ayarlar" aria-label="Okuma ayarları">
              <Icon name="i-settings" />
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
