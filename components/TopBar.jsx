"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { useApp } from "./Providers";

const NAV = [["/", "Ana sayfa"], ["/kesfet", "Keşfet"], ["/kategori/transfer", "Transfer"], ["/kategori/mac", "Maç"], ["/kategori/gundem", "Gündem"]];

export default function TopBar() {
  const path = usePathname();
  const { cycleTheme, bookmarks, dark } = useApp();
  const active = path.startsWith("/haber/") ? "/" : path;

  return (
    <header className="topbar">
      <div className="topbar-in">
        <Link className="brand" href="/" aria-label="ForzaX ana sayfa">
          <svg className="mark" viewBox="0 0 30 34" aria-hidden="true">
            <path d="M15 1 28 6v10c0 8-5.5 14.5-13 17C7.5 30.5 2 24 2 16V6z" fill="#a4121c" />
            <path d="M15 4.4 25 8.2v7.8c0 6.3-4.2 11.5-10 13.8z" fill="#f6b73c" opacity=".95" />
            <path d="M11 19.5c0-4 1.6-6.5 4-6.5 2.6 0 4 2.6 4 6.5M12.6 22.5h4.8" stroke="#fff" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          </svg>
          Forza<span className="brand-x">X</span>
        </Link>
        <nav className="nav" aria-label="Ana menü">
          {NAV.map(([href, label]) => (
            <Link key={href} className={active === href ? "on" : ""} href={href}>{label}</Link>
          ))}
        </nav>
        <div className="grow" />
        <Link className="iconbtn top-only" href="/arama" aria-label="Haber ara">
          <Icon name="i-search" />
        </Link>
        <Link className="iconbtn top-only" href="/kayitli" aria-label="Kayıtlı haberler">
          <Icon name="i-bookmark" />
          <i className={"dot" + (bookmarks.length ? " show" : "")} id="bmdot" />
        </Link>
        <Link className="iconbtn" href="/ayarlar" aria-label="Okuma ayarları">
          <Icon name="i-settings" />
        </Link>
        <button type="button" className="iconbtn" id="themebtn" aria-label="Tema değiştir" onClick={cycleTheme}>
          <svg className="ic" id="themeicon" viewBox="0 0 24 24" aria-hidden="true"><use href={dark ? "#i-sun" : "#i-moon"} /></svg>
        </button>
      </div>
    </header>
  );
}
