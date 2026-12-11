import { Suspense } from "react";
import { ALL, toClientArticle } from "../../lib/news";
import SearchClient from "../../components/SearchClient";

export const metadata = {
  title: "Haber ara",
  description: "Galatasaray haberlerinde başlık, özet ve metinlerde arama yapın.",
  robots: { index: false, follow: true }
};

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchClient all={ALL.map(toClientArticle)} />
    </Suspense>
  );
}
