import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="wrap foot">
      <span className="brand">Forza<span className="brand-x">X</span></span>
      <span>Reklamsız, sade, göz yormayan Galatasaray haberleri.</span>
      <Link href="/ayarlar">Okuma ayarları</Link>
      <SocialLinks />
    </footer>
  );
}
