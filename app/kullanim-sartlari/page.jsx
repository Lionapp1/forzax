import { PageHeader } from "../../components/ArticleBits";

export const metadata = {
  title: "Kullanım Şartları",
  description: "ForzaX kullanım şartları: haber kaynakları, kişisel kullanım ve içerik sorumluluğu hakkında bilgilendirme.",
  alternates: { canonical: "/kullanim-sartlari" }
};

export default function TermsPage() {
  return (
    <>
      <PageHeader icon="i-type" title="Kullanım Şartları" description="ForzaX’ı kullanırken geçerli olan temel koşullar." />
      <div className="panel corporate-panel">
        <ul>
          <li>ForzaX, haberleri kaynak bağlantılarıyla birlikte sunar. Haber metinleri ve görseller üzerindeki haklar ilgili yayıncılara aittir.</li>
          <li>Site kişisel kullanım içindir; içeriklerin toplu olarak yeniden yayımlanması kaynak iznine tabidir.</li>
          <li>Skor, fikstür, puan durumu ve transfer bilgileri kaynaklara göre değişebilir; kesin bilgiler için resmi kaynakları takip edin. Puan durumu bilgilendirme amaçlıdır.</li>
          <li>Hatalı veya eksik bilgi gördüğünüzde İletişim sayfasından bize bildirebilirsiniz.</li>
        </ul>
        <p>Bu şartlar güncellenebilir; güncel sürüm bu sayfada yayımlanır.</p>
      </div>
    </>
  );
}
