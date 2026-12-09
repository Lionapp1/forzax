import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="wrap foot">
      <span className="brand">Forza<span className="brand-x">X</span></span>
      <span>Galatasaray haberleri; reklamsız, sade ve okuması kolay.</span>
      <SocialLinks />
    </footer>
  );
}
