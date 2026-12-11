"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const TABS = [
  ["/", "Ana Sayfa", "i-home", false],
  ["/kesfet", "Keşfet", "i-search", false],
  ["/kadro", "Kadro", "i-shield", true],
  ["/reels", "Reels", "i-play", false],
  ["/duvar-kagitlari", "Duvar Kağıtları", "i-image", false],
  ["/ayarlar", "Ayarlar", "i-settings", false]
];

export default function BottomTabs() {
  const path = usePathname() || "/";
  const active = path.startsWith("/haber/") || path.startsWith("/kategori/")
    ? "/kesfet"
    : path.startsWith("/arama")
      ? "/kesfet"
      : path.startsWith("/ayarlar") || path.startsWith("/profil") || path.startsWith("/kayitli")
        ? "/ayarlar"
        : path;
  return (
    <nav className="tabs" aria-label="Alt menü">
      {TABS.map(([href, label, icon, center]) => (
        <Link
          key={href}
          className={(active === href ? "on" : "") + (center ? " tab-center" : "")}
          href={href}
          prefetch
          aria-label={label}
          title={label}
        >
          <Icon name={icon} />
        </Link>
      ))}
    </nav>
  );
}
