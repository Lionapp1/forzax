import Link from "next/link";
import { ALL, toStoryArticle } from "../lib/news";
import Stories from "../components/Stories";
import PostCard from "../components/PostCard";
import Icon from "../components/Icon";
import { RSS_ALTERNATE } from "../lib/site";

export const metadata = {
  title: { absolute: "ForzaX – Galatasaray Haberleri" },
  description:
    "Galatasaray A takımı ve U19 futbol haberleri; maçlar, transferler ve gündem tek akışta.",
  alternates: {
    canonical: "/",
    languages: { "tr-TR": "/", "x-default": "/" },
    types: { "application/rss+xml": RSS_ALTERNATE }
  }
};

export default function HomePage() {
  const feed = [...ALL].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  return (
    <>
      <Stories articles={ALL.map(toStoryArticle)} />

      <div className="social-feed">
        {feed.map((article, index) => (
          <PostCard key={article.id} article={article} first={index === 0} />
        ))}
        <Link className="btn feed-more" href="/kesfet">Tüm gündemi gör <Icon name="i-chevron" small /></Link>
      </div>
    </>
  );
}
