import Link from "next/link";
import { ART } from "../lib/articles";
import { ALL, LIVE, LIVE_AT, toTopicArticle } from "../lib/news";
import Icon from "../components/Icon";
import Ticker from "../components/Ticker";
import LiveSection from "../components/LiveSection";
import ArticleCard from "../components/ArticleCard";
import NewsRow from "../components/NewsRow";
import SidePanel from "../components/SidePanel";
import { FixturesPanel, TeamStatusPanel } from "../components/TeamPanels";
import TopicFeed from "../components/TopicFeed";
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

  return (
    <>
      <Ticker items={tickItems} />
      <div className="home-top-panels">
        <TeamStatusPanel />
        <FixturesPanel />
      </div>
      <TopicFeed articles={ALL.map(toTopicArticle)} />
      <LiveSection items={LIVE} at={LIVE_AT} n={6} />
      <div className="section-h home-lead-head"><h2>Manşet</h2></div>
      <Link className="card lead home-lead" href={"/haber/" + lead.id}>
        <Cover a={lead} />
        <div className="body">
          <Tag a={lead} /><h1>{lead.title}</h1><p>{lead.dek}</p><Meta a={lead} />
        </div>
      </Link>
      <div className="grid home-grid">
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
