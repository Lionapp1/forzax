import { ALL, toClientArticle } from "../../lib/news";
import { REELS } from "../../lib/reels";
import SearchClient from "../../components/SearchClient";

export const metadata = {
  title: "Haber ara",
  description: "Galatasaray haberlerinde başlık, özet ve metinlerde arama yapın.",
  robots: { index: false, follow: true }
};

export default async function SearchPage({ searchParams }) {
  const { q } = await searchParams;
  return <SearchClient initialQ={typeof q === "string" ? q : ""} all={ALL.map(toClientArticle)} reels={REELS} />;
}
