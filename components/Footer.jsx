"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import SocialLinks from "./SocialLinks";

const EXPLORE_LINKS = [
  { href: "/kesfet", label: "Gündem (Keşfet)", icon: "i-news" },
  { href: "/kategori/mac", label: "Maç Haberleri", icon: "i-ball" },
  { href: "/kategori/transfer", label: "Transfer", icon: "i-swaps" },
  { href: "/kategori/gundem", label: "Gündem", icon: "i-star" },
  { href: "/kategori/u19", label: "U19", icon: "i-bolt" },
  { href: "/kadro", label: "Kadro & Yönetim", icon: "i-shield" },
  { href: "/reels", label: "Reels", icon: "i-play" },
  { href: "/ayarlar", label: "Ayarlar", icon: "i-settings" },
  { href: "/duvar-kagitlari", label: "Duvar Kağıtları", icon: "i-image" }
];

const CORPORATE_LINKS = [
  { href: "/hakkimizda", label: "Hakkımızda", icon: "i-shield" },
  { href: "/iletisim", label: "İletişim", icon: "i-share" },
  { href: "/gizlilik-politikasi", label: "Gizlilik ve KVKK", icon: "i-eye" },
  { href: "/kullanim-sartlari", label: "Kullanım Şartları", icon: "i-type" }
];

const HIDDEN_ROUTES = new Set(["/kayitli", "/ayarlar", "/reels"]);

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
            Galatasaray A takımı ve U19 futbol haberleri; kadro, teknik heyet ve yönetim tek yerde.
            Haberler, kaynak bağlantılarıyla birlikte yayımlanır.
          </p>
        </div>
        <nav className="foot-col" aria-label="Alt bilgi keşfet bağlantıları">
          <h3><Icon name="i-grid" small /> Kahramanlar</h3>
          {EXPLORE_LINKS.map(link => (
            <Link key={link.href} href={link.href}><Icon name={link.icon} small /> {link.label}</Link>
          ))}
        </nav>
        <nav className="foot-col" aria-label="Alt bilgi kurumsal bağlantıları">
          <h3><Icon name="i-shield" small /> Kurumsal</h3>
          {CORPORATE_LINKS.map(link => (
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
        <span><a href="/rss.xml">RSS</a> · <a href="/sitemap.xml">Site haritası</a></span>
      </div>
    </footer>
  );
}
