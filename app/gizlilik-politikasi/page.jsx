import { PageHeader } from "../../components/ArticleBits";

export const metadata = {
  title: "Gizlilik Politikası ve KVKK",
  description: "ForzaX gizlilik bilgilendirmesi: yerel tercihler, bildirim izni ve üçüncü taraf bağlantılar hakkında açık özet.",
  alternates: { canonical: "/gizlilik-politikasi" }
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader icon="i-eye" title="Gizlilik Politikası ve KVKK" description="Verilerinizin cihazınızda nasıl işlendiğine dair kısa bilgilendirme." />
      <div className="panel corporate-panel">
        <ul>
          <li>Tema, yazı boyutu/yazı tipi, kayıtlı haberler ve bildirim tercihiniz yalnızca bu cihazın yerel depolamasında saklanır.</li>
          <li>Üyelik sistemi yoktur; ad, e-posta veya telefon bilgisi toplanmaz.</li>
          <li>Tarayıcı bildirimi yalnızca siz açarsanız istenir. İzni tarayıcı ayarlarından her zaman geri alabilirsiniz.</li>
          <li>Uygulama önbelleği (service worker), sayfaların çevrimdışı açılabilmesi için cihazınızda saklanır.</li>
          <li>Haber kaynaklarına ve sosyal medya bağlantılarına tıkladığınızda ilgili sitenin kendi gizlilik politikası geçerli olur.</li>
        </ul>
        <p>KVKK kapsamındaki talepleriniz için İletişim sayfasındaki sosyal medya hesapları üzerinden bize ulaşabilirsiniz.</p>
      </div>
    </>
  );
}
