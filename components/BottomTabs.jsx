"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const TABS = [["/", "Ana sayfa", "i-home"], ["/kesfet", "Keşfet", "i-grid"], ["/reels", "Reels", "i-play"], ["/arama", "Ara", "i-search"], ["/ayarlar", "Ayarlar", "i-settings"]];

export default function BottomTabs() {
  const path = usePathname() || "/";
  const active = path.startsWith("/haber/")
    ? "/"
    : path === "/kayitli"
      ? "/ayarlar"
      : path;
  return (
    <nav className="tabs" aria-label="Alt menü">
      {TABS.map(([href, label, icon]) => (
        <Link key={href} className={active === href ? "on" : ""} href={href} prefetch>
          <Icon name={icon} /> {label}
        </Link>
      ))}
    </nav>
  );
}
