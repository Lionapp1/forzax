import { PageHeader } from "../../components/ArticleBits";

export const metadata = {
  title: "Hakkımızda",
  description: "ForzaX hakkında: Galatasaray A takımı ve U19 haberlerini kaynak bağlantılarıyla sunan bağımsız okuyucu.",
  alternates: { canonical: "/hakkimizda" }
};

export default function AboutPage() {
  return (
    <>
      <PageHeader icon="i-shield" title="Hakkımızda" description="ForzaX bağımsız bir Galatasaray haber okuyucusudur." />
      <div className="panel corporate-panel">
        <p>ForzaX, Galatasaray A takımı ve U19 futbol haberlerini reklamsız, sade ve okuması kolay bir arayüzle sunmak için hazırlanmıştır.</p>
        <p>Haberler; kulübün resmi kanalları ve spor medyasındaki açık kaynaklardan derlenir. Her haberde kaynağa bağlantı verilir; içeriklerin hakları ilgili yayıncılara aittir.</p>
        <p>ForzaX, Galatasaray Spor Kulübü’nün resmi yayın organı değildir. Skor ve fikstür bilgileri kaynaklara göre değişebilir; önemli gelişmeler kaynak bağlantıları üzerinden takip edilebilir.</p>
      </div>
    </>
  );
}
