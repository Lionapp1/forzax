import { Fragment } from "react";
import { ALL, toStoryArticle } from "../lib/news";
import FixturesPanel from "../components/FixturesPanel";
import Stories from "../components/Stories";
import PostCard from "../components/PostCard";
import { RSS_ALTERNATE, SITE_DESCRIPTION } from "../lib/site";

export const metadata = {
  title: { absolute: "ForzaX – Galatasaray Haberleri" },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
    languages: { "tr-TR": "/", "x-default": "/" },
    types: { "application/rss+xml": RSS_ALTERNATE }
  }
};

export default function HomePage() {
  const feed = [...ALL].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  return (
    <>
      <Stories articles={ALL.map(toStoryArticle)} />
      <div className="social-feed">
        {feed.map((article, index) => (
          <Fragment key={article.id}>
            {index === 3 && <FixturesPanel />}
            <PostCard article={article} first={index === 0} />
          </Fragment>
        ))}
      </div>
    </>
  );
}
