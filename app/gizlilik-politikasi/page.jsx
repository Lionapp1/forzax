import { PageHeader } from "../../components/ArticleBits";

export const metadata = {
  title: "Gizlilik Politikası ve KVKK",
  description: "ForzaX gizlilik bilgilendirmesi: yerel tercihler, bildirim izni ve üçüncü taraf bağlantılar hakkında açık özet.",
  alternates: { canonical: "/gizlilik-politikasi" }
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader icon="i-eye" title="Gizlilik Politikası ve KVKK" description="Verilerinizin cihazınızda nasıl işlendiğine dair kısa bilgilendirme. Son güncelleme: Aralık 2026." />
      <div className="panel corporate-panel">
        <ul>
          <li><b>Hesap yok, izleme yok:</b> Üyelik sistemi yoktur; ad, e-posta veya telefon bilgisi toplanmaz. Çerez kullanılmaz ve analitik/izleme aracı çalıştırılmaz.</li>
          <li><b>Yalnızca cihazınızda saklananlar:</b> Tema (açık/koyu/sistem), yazı tipi ve boyutu, kayıtlı haberler, beğeniler, favori futbolcunuz, görünen adınız ve hikâye görüntüleme durumunuz yalnızca bu cihazın yerel depolamasında (localStorage) durur; sunucumuza gönderilmez. Ayarlar sayfasındaki "Verilerimi sıfırla" ile hepsini tek dokunuşla silebilirsiniz.</li>
          <li><b>Bildirimler:</b> Tarayıcı bildirimi yalnızca siz Ayarlar'dan açarsanız ve tarayıcı izin isterse istenir. İzin verilmezse hiçbir bildirim gönderilmez. İzni tarayıcı/cihaz ayarlarından her zaman geri alabilirsiniz.</li>
          <li><b>Uygulama önbelleği:</b> Service worker, sayfaların çevrimdışı açılabilmesi için gerekli dosyaları cihazınızda önbelleğe alır.</li>
          <li><b>Dış görseller ve bağlantılar:</b> Futbolcu ve kulüp fotoğrafları galatasaray.org ve Wikimedia gibi açık kaynaklardan yüklenir; bu isteklerde IP adresiniz ilgili sunucuya iletilir. Haber kaynaklarına ve sosyal medya bağlantılarına tıkladığınızda ilgili sitenin kendi gizlilik politikası geçerli olur.</li>
          <li><b>APK sürümü:</b> Uygulamayı APK olarak kurduysanız veriler yine yalnızca cihazınızda tutulur; APK sürümü ek veri toplamaz.</li>
        </ul>
        <p>KVKK kapsamındaki talepleriniz için İletişim sayfasındaki sosyal medya hesapları üzerinden bize ulaşabilirsiniz.</p>
      </div>
    </>
  );
}
