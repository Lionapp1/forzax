import Link from "next/link";
import SocialLinks from "./SocialLinks";

const EXPLORE_LINKS = [
  ["/", "Ana sayfa"],
  ["/kesfet", "Keşfet"],
  ["/kategori/transfer", "Transfer"],
  ["/kategori/mac", "Maç"],
  ["/kategori/gundem", "Gündem"]
];

const READING_LINKS = [
  ["/kayitli", "Kayıtlı haberler"],
  ["/arama", "Haber ara"],
  ["/ayarlar", "Okuma ayarları"]
];

export default function Footer() {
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
          <h3>Keşfet</h3>
          {EXPLORE_LINKS.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav className="foot-col" aria-label="Alt bilgi okuma bağlantıları">
          <h3>Okuma</h3>
          {READING_LINKS.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="foot-col foot-social-col">
          <h3>Sosyal medya</h3>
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
