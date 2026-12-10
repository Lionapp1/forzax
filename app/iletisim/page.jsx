import { PageHeader } from "../../components/ArticleBits";
import SocialLinks from "../../components/SocialLinks";

export const metadata = {
  title: "İletişim",
  description: "ForzaX ile Instagram ve Threads üzerinden iletişime geçin. Düzeltme ve önerilerinizi paylaşın.",
  alternates: { canonical: "/iletisim" }
};

export default function ContactPage() {
  return (
    <>
      <PageHeader icon="i-share" title="İletişim" description="Öneri ve düzeltmeleriniz için bize sosyal medya hesaplarımızdan ulaşabilirsiniz." />
      <div className="panel corporate-panel">
        <div className="ph">Sosyal medya</div>
        <SocialLinks />
        <p className="note">Instagram ve Threads&apos;te @forzagundem hesabını takip edebilirsiniz. Haber düzeltme isteklerinde haberin başlığını ve kaynak bağlantısını iletmeniz yeterli olur.</p>
      </div>
    </>
  );
}
