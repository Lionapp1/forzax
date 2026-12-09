import SettingsClient from "../../components/SettingsClient";

export const metadata = {
  title: "Okuma ayarları",
  description: "Yazı boyutu, yazı tipi ve tema seçeneklerini düzenleyin.",
  robots: { index: false, follow: true }
};

export default function SettingsPage() {
  return <SettingsClient />;
}
