import NotificationsClient from "../../components/NotificationsClient";

export const metadata = {
  title: "Bildirimler",
  description: "ForzaX bildirimleri: yeni haberler telefonuna anında gelsin. Durum, açma/kapama ve bildirim kutusu.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/bildirimler" }
};

export default function NotificationsPage() {
  return <NotificationsClient />;
}
