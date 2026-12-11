import { Fragment } from "react";
import { ART } from "../lib/articles";
import { ALL, LIVE, toStoryArticle } from "../lib/news";
import Ticker from "../components/Ticker";
import { FixturesPanel, TeamStatusPanel } from "../components/TeamPanels";
import LiveScores from "../components/LiveScores";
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

function parseFactScorers(article) {
  const scorers = [];
  for (const [key, value] of article.facts || []) {
    const lowerKey = String(key).toLocaleLowerCase("tr");
    const side = lowerKey.includes(String(article.score.a).toLocaleLowerCase("tr"))
      ? "home"
      : lowerKey.includes(String(article.score.b).toLocaleLowerCase("tr"))
        ? "away"
        : null;
    if (!side) continue;
    for (const segment of String(value).split(",")) {
      const minutes = [...segment.matchAll(/(\d+(?:\+\d+)?)'/g)].map(match => match[1]);
      if (!minutes.length) continue;
      const penalty = /\(P\)/.test(segment);
      const name = segment
        .replace(/.*\d+(?:\+\d+)?'\s*(?:ve\s*)?/, "")
        .replace(/\s*\(P\)\s*$/, "")
        .trim();
      if (!name) continue;
      minutes.forEach(minute => scorers.push({
        side,
        name: `${name}${penalty ? " (P)" : ""}`,
        minute: `${minute}'`
      }));
    }
  }
  return scorers.sort((a, b) => (parseInt(a.minute, 10) || 0) - (parseInt(b.minute, 10) || 0));
}

function toFallbackMatch(article) {
  if (!article.score || !/^\d+\s*-\s*\d+$/.test(String(article.score.n).trim())) return null;
  const [homeScore, awayScore] = String(article.score.n).split("-").map(value => parseInt(value, 10) || 0);
  return {
    id: article.id,
    league: (article.score.lig || "Maç").split("·")[0].trim() || "Maç",
    home: article.score.a,
    away: article.score.b,
    homeScore,
    awayScore,
    state: "final",
    statusText: "Maç Sonu",
    date: new Date(article.date).getTime(),
    scorers: parseFactScorers(article)
  };
}

export default function HomePage() {
  const tickItems = LIVE.length ? LIVE.slice(0, 3) : [ART[0], ART[1], ART[4]];
  const fallbackMatches = ALL
    .filter(article => article.score && /^\d+\s*-\s*\d+$/.test(String(article.score.n).trim()))
    .filter(article => Date.now() - new Date(article.date).getTime() <= 7 * 24 * 60 * 60 * 1000)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 1)
    .map(toFallbackMatch)
    .filter(Boolean);
  const feed = [...ALL].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  return (
    <>
      <Stories articles={ALL.map(toStoryArticle)} />
      <Ticker items={tickItems} />
      <LiveScores fallbackMatches={fallbackMatches} />
      <div className="social-feed">
        {feed.map((article, index) => (
          <Fragment key={article.id}>
            {index === 3 && (
              <div className="home-top-panels feed-panels">
                <TeamStatusPanel />
                <FixturesPanel />
              </div>
            )}
            <PostCard article={article} first={index === 0} />
          </Fragment>
        ))}
      </div>
    </>
  );
}
