import Link from "next/link";
import { ALL, toStoryArticle, getAllArticles, newsTime } from "../lib/news";
import Stories from "../components/Stories";
import MatchdayBanner from "../components/MatchdayBanner";
import { getMatchToday, stadiumImage } from "../lib/standings";
import HomeFeed from "../components/HomeFeed";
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
  const matchToday = await getMatchToday();
  const matchHref = matchToday
    ? ALL.find(a => new RegExp(matchToday.title.split(" ")[0], "i").test(a.title))?.id
    : null;
  const sorted = [...allArticles].sort((a, b) => newsTime(b) - newsTime(a));
  const feed = sorted.slice(0, 6);
  const rest = sorted.slice(6).map(toStoryArticle);

  return (
    <>
      {matchToday && <link rel="preload" as="image" href={stadiumImage()} fetchPriority="high" />}
      <Stories articles={allArticles.map(toStoryArticle)} />
      {matchToday && <MatchdayBanner match={matchToday} href={matchHref ? `/haber/${matchHref}` : "/fikstur"} bgUrl={stadiumImage()} />}

      <HomeFeed initial={feed} rest={rest} />
    </>
  );
}
