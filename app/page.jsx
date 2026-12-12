import Link from "next/link";
import { ALL, toStoryArticle, getAllArticles } from "../lib/news";
import Stories from "../components/Stories";
import MatchdayBanner from "../components/MatchdayBanner";
import { getMatchToday, stadiumImage } from "../lib/standings";
import { getTransfers, matchTransfers } from "../lib/transfers";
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

export default async function HomePage() {
  const allArticles = await getAllArticles();
  const transfers = await getTransfers();
  const matchToday = await getMatchToday();
  const matchHref = matchToday
    ? ALL.find(a => new RegExp(matchToday.title.split(" ")[0], "i").test(a.title))?.id
    : null;
  const feed = [...allArticles].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  return (
    <>
      {matchToday && <link rel="preload" as="image" href={stadiumImage()} fetchPriority="high" />}
      <Stories articles={allArticles.map(toStoryArticle)} />
      {matchToday && <MatchdayBanner match={matchToday} href={matchHref ? `/haber/${matchHref}` : "/fikstur"} bgUrl={stadiumImage()} />}

      <div className="social-feed">
        {feed.map((article, index) => (
          <PostCard
            key={article.id}
            article={article}
            first={index === 0}
            transferInfo={matchTransfers(`${article.title} ${article.dek || ""}`, transfers)}
          />
        ))}
        <Link className="btn feed-more" href="/kesfet">Tüm gündemi gör <Icon name="i-chevron" small /></Link>
      </div>
    </>
  );
}
