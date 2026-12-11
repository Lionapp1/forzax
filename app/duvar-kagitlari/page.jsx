import Link from "next/link";
import { WALLPAPERS } from "../../lib/wallpapers";
import WallpapersClient from "../../components/WallpapersClient";
import Icon from "../../components/Icon";

export const metadata = {
  title: "Duvar Kağıtları",
  description: "Galatasaray duvar kağıtları: Osimhen, Leão, Batrakov, RAMS Park ve daha fazlası; telefon ve masaüstü için yüksek çözünürlüklü.",
  alternates: { canonical: "/duvar-kagitlari" }
};

export default function WallpapersPage() {
  return (
    <>
      <section className="squad-hero" aria-labelledby="wp-title">
        <span className="tag">Taraftar koleksiyonu</span>
        <h1 id="wp-title">Duvar Kağıtları</h1>
        <p>Telefonun ve bilgisayarın için sarı-kırmızı duvar kağıtları. Görsele dokun, tam ekran aç, beğendiğini indirip kur. Yeni görseller buraya sürekli ekleniyor.</p>
        <Link className="btn solid" href="/kadro"><Icon name="i-shield" small /> Kadroyu gör</Link>
      </section>

      <WallpapersClient items={WALLPAPERS} />
    </>
  );
}
