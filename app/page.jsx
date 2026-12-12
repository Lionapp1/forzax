import Link from "next/link";
import { ALL, toStoryArticle, getAllArticles } from "../lib/news";
import Stories from "../components/Stories";
import MatchdayBanner from "../components/MatchdayBanner";
import { MATCHDAYS, stadiumImage } from "../lib/standings";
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
  const todayTr = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  const matchToday = MATCHDAYS.find(m => m.date === todayTr) || null;
  const matchHref = matchToday
    ? ALL.find(a => new RegExp(matchToday.title.split(" ")[0], "i").test(a.title))?.id
    : null;
  const feed = [...allArticles].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  return (
    <>
      <Stories articles={ALL.map(toStoryArticle)} />
      {matchToday && <MatchdayBanner match={matchToday} href={matchHref ? `/haber/${matchHref}` : "/fikstur"} bgUrl={stadiumImage(1400)} />}

      <div className="social-feed">
        {feed.map((article, index) => (
          <PostCard key={article.id} article={article} first={index === 0} />
        ))}
        <Link className="btn feed-more" href="/kesfet">Tüm gündemi gör <Icon name="i-chevron" small /></Link>
      </div>
    </>
  );
}
