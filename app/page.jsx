import Link from "next/link";
import { ART } from "../lib/articles";
import { ALL, LIVE, LIVE_AT, toStoryArticle } from "../lib/news";
import Icon from "../components/Icon";
import Ticker from "../components/Ticker";
import LiveSection from "../components/LiveSection";
import ArticleCard from "../components/ArticleCard";
import NewsRow from "../components/NewsRow";
import SidePanel from "../components/SidePanel";
import { FixturesPanel, TeamStatusPanel } from "../components/TeamPanels";
import LiveScores from "../components/LiveScores";
import Stories from "../components/Stories";
import { Tag, Meta, Cover } from "../components/ArticleBits";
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
  const lead = ART[0];
  const son = [ART[1], ART[2], ART[4]];
  const tickItems = LIVE.length ? LIVE.slice(0, 3) : [ART[0], ART[1], ART[4]];
  const sec = (k, title) => (
    <>
      <div className="section-h">
        <h2>{title}</h2>
        <Link className="link" href={"/kategori/" + k}>Tümünü gör<Icon name="i-chevron" small /></Link>
      </div>
      <div className="cards3">{ART.filter(a => a.cat === k).map(a => <ArticleCard key={a.id} a={a} />)}</div>
    </>
  );
  const sonHtml = LIVE.length ? null : (
    <>
      <div className="section-h">
        <h2>Son dakika</h2>
        <Link className="link" href="/kesfet">Tümünü gör<Icon name="i-chevron" small /></Link>
      </div>
      <div className="card listcard">{son.map(a => <NewsRow key={a.id} a={a} />)}</div>
    </>
  );

  const fallbackMatches = ALL
    .filter(article => article.score && /^\d+\s*-\s*\d+$/.test(String(article.score.n).trim()))
    .filter(article => Date.now() - new Date(article.date).getTime() <= 7 * 24 * 60 * 60 * 1000)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 1)
    .map(toFallbackMatch)
    .filter(Boolean);

  return (
    <>
      <Ticker items={tickItems} />
      <Stories articles={ALL.map(toStoryArticle)} />
      <LiveScores fallbackMatches={fallbackMatches} />
      <div className="home-top-panels">
        <TeamStatusPanel />
        <FixturesPanel />
      </div>
      <LiveSection items={LIVE} at={LIVE_AT} n={6} />
      <div className="section-h"><h2>Manşet</h2></div>
      <Link className="card lead" href={"/haber/" + lead.id}>
        <Cover a={lead} />
        <div className="body">
          <Tag a={lead} /><h1>{lead.title}</h1><p>{lead.dek}</p><Meta a={lead} />
        </div>
      </Link>
      <div className="grid">
        <div>
          {sonHtml}
          {sec("mac", "Maç")}
          {sec("transfer", "Transfer")}
          {sec("gundem", "Gündem")}
        </div>
        <SidePanel />
      </div>
    </>
  );
}
