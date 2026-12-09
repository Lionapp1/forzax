"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { useApp } from "./Providers";

const NAV = [["/", "Ana sayfa"], ["/kesfet", "Keşfet"], ["/kategori/transfer", "Transfer"], ["/kategori/mac", "Maç"], ["/kategori/gundem", "Gündem"]];

export default function TopBar() {
  const path = usePathname();
  const { bookmarks } = useApp();
  const active = path.startsWith("/haber/") ? "/" : path;

  return (
    <header className="topbar">
      <div className="topbar-in">
        <Link className="brand" href="/" aria-label="ForzaX ana sayfa">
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
      </div>
    </header>
  );
}
