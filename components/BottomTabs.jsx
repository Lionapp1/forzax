"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const TABS = [["/", "Ana sayfa", "i-home"], ["/kesfet", "Keşfet", "i-grid"], ["/arama", "Ara", "i-search"], ["/kayitli", "Kayıtlılar", "i-bookmark"]];

export default function BottomTabs() {
  const path = usePathname();
  const active = path.startsWith("/haber/") ? "/" : path;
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
