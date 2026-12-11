"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const TABS = [
  ["/", "Ana Sayfa", "i-home", false],
  ["/kahramanlar", "Keşfet", "i-search", false],
  ["/sohbet", "Sohbet", "i-chat", true],
  ["/reels", "Reels", "i-play", false],
  ["/profil", "Profil", "i-user", false]
];

export default function BottomTabs() {
  const path = usePathname() || "/";
  const active = path.startsWith("/haber/")
    ? "/"
    : path.startsWith("/kahraman")
      ? "/kahramanlar"
      : path.startsWith("/profil") || path.startsWith("/kayitli")
        ? "/profil"
        : path;
  return (
    <nav className="tabs" aria-label="Alt menü">
      {TABS.map(([href, label, icon, center]) => (
        <Link
          key={href}
          className={(active === href ? "on" : "") + (center ? " tab-center" : "")}
          href={href}
          prefetch={!center}
        >
          <Icon name={icon} /> {label}
        </Link>
      ))}
    </nav>
  );
}
