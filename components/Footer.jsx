"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import SocialLinks from "./SocialLinks";

const EXPLORE_LINKS = [
  { href: "/", label: "Ana sayfa", icon: "i-home" },
  { href: "/kesfet", label: "Keşfet", icon: "i-grid" },
  { href: "/kategori/transfer", label: "Transfer", icon: "i-swaps" },
  { href: "/kategori/mac", label: "Maç", icon: "i-ball" },
  { href: "/kategori/gundem", label: "Gündem", icon: "i-news" }
];

const READING_LINKS = [
  { href: "/kayitli", label: "Kayıtlı haberler", icon: "i-bookmark" },
  { href: "/arama", label: "Haber ara", icon: "i-search" },
  { href: "/ayarlar", label: "Okuma ayarları", icon: "i-settings" }
];

const HIDDEN_ROUTES = new Set(["/ayarlar", "/kayitli"]);

export default function Footer() {
  const pathname = usePathname();
  if (HIDDEN_ROUTES.has(pathname) || pathname?.startsWith("/arama")) return null;

  const year = new Date().getFullYear();
  return (
    <footer className="wrap foot">
      <div className="foot-top">
        <div className="foot-brand">
          <Link className="brand" href="/" aria-label="ForzaX ana sayfa">
            Forza<span className="brand-x">X</span>
          </Link>
          <p>
            Galatasaray A takımı ve U19 futbol haberlerini reklamsız, sade ve okuması kolay bir arayüzle sunar.
            Haberler, kaynak bağlantılarıyla birlikte yayımlanır.
          </p>
        </div>
        <nav className="foot-col" aria-label="Alt bilgi keşfet bağlantıları">
          <h3><Icon name="i-grid" small /> Keşfet</h3>
          {EXPLORE_LINKS.map(link => (
            <Link key={link.href} href={link.href}><Icon name={link.icon} small /> {link.label}</Link>
          ))}
        </nav>
        <nav className="foot-col" aria-label="Alt bilgi okuma bağlantıları">
          <h3><Icon name="i-type" small /> Okuma</h3>
          {READING_LINKS.map(link => (
            <Link key={link.href} href={link.href}><Icon name={link.icon} small /> {link.label}</Link>
          ))}
        </nav>
        <div className="foot-col foot-social-col">
          <h3><Icon name="i-share" small /> Sosyal medya</h3>
          <SocialLinks />
          <p>Instagram ve Threads&apos;te @forzagundem</p>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© {year} ForzaX. Tüm hakları saklıdır.</span>
        <span>Haber içeriklerinin kaynağı, ilgili yayıncılar ve resmi kulüp kanallarıdır.</span>
      </div>
    </footer>
  );
}
