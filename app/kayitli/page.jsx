import { ALL, toClientArticle } from "../../lib/news";
import SavedClient from "../../components/SavedClient";

export const metadata = {
  title: "Kayıtlı haberler",
  description: "Daha sonra okumak için kaydettiğiniz Galatasaray haberleri.",
  robots: { index: false, follow: true }
};

export default function SavedPage() {
  return <SavedClient all={ALL.map(toClientArticle)} />;
}
