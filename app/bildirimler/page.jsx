import NotificationsClient from "../../components/NotificationsClient";
import { getAllArticles } from "../../lib/news";

export const metadata = {
  title: "Bildirimler",
  description: "ForzaX bildirimleri: yeni haberler telefonuna anında gelsin. Durum, açma/kapama ve son bildirim haberleri.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/bildirimler" }
};

export const revalidate = 60;

export default async function NotificationsPage() {
  const all = await getAllArticles();
  const latest = [...all]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)
    .map(a => ({
      id: a.id,
      title: a.title,
      source: a.source || "",
      dateText: new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(a.date))
    }));
  return <NotificationsClient latest={latest} />;
}
