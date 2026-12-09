import { ALL } from "../../lib/news";
import SearchClient from "../../components/SearchClient";

export const metadata = { title: "Ara" };

export default async function SearchPage({ searchParams }) {
  const { q } = await searchParams;
  return <SearchClient initialQ={typeof q === "string" ? q : ""} all={ALL} />;
}
