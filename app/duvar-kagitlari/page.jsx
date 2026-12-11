import Link from "next/link";
import { WALLPAPERS, wallpaperUrl } from "../../lib/wallpapers";
import Icon from "../../components/Icon";

export const metadata = {
  title: "Duvar Kağıtları",
  description: "Galatasaray duvar kağıtları: telefon ve masaüstü için yüksek çözünürlüklü RAMS Park, antrenman ve logo görselleri.",
  alternates: { canonical: "/duvar-kagitlari" }
};

function WallpaperCard({ item }) {
  return (
    <figure className={"wp-card wp-" + item.kind}>
      <img src={wallpaperUrl(item.file, 900)} alt={item.label} loading="lazy" decoding="async" />
      <figcaption className="wp-cap">
        <span>
          <b>{item.label}</b>
          <small>{item.w} × {item.h} · {item.kind === "phone" ? "Telefon" : "Masaüstü"}</small>
        </span>
        <a
          className="wp-download"
          href={wallpaperUrl(item.file, 1920)}
          target="_blank"
          rel="noopener"
          aria-label={`${item.label} duvar kağıdını tam boy aç`}
        >
          <Icon name="i-image" small /> İndir
        </a>
      </figcaption>
    </figure>
  );
}

export default function WallpapersPage() {
  const phones = WALLPAPERS.filter(w => w.kind === "phone");
  const desktops = WALLPAPERS.filter(w => w.kind === "desktop");
  return (
    <>
      <section className="squad-hero" aria-labelledby="wp-title">
        <span className="tag">Taraftar koleksiyonu</span>
        <h1 id="wp-title">Duvar Kağıtları</h1>
        <p>Telefonun ve bilgisayarın için sarı-kırmızı duvar kağıtları. Görsele dokun, tam boy açıp kaydet. Yeni görseller buraya sürekli eklenecek.</p>
        <Link className="btn solid" href="/kadro"><Icon name="i-shield" small /> Kadroyu gör</Link>
      </section>

      <section aria-labelledby="wp-phone-title">
        <div className="section-h">
          <h2 id="wp-phone-title"><Icon name="i-image" small /> Telefon</h2>
          <span className="note">{phones.length} görsel</span>
        </div>
        <div className="wp-grid phone">
          {phones.map(item => <WallpaperCard key={item.file} item={item} />)}
        </div>
      </section>

      <section aria-labelledby="wp-desktop-title">
        <div className="section-h">
          <h2 id="wp-desktop-title"><Icon name="i-image" small /> Masaüstü</h2>
          <span className="note">{desktops.length} görsel</span>
        </div>
        <div className="wp-grid desktop">
          {desktops.map(item => <WallpaperCard key={item.file} item={item} />)}
        </div>
      </section>
    </>
  );
}
