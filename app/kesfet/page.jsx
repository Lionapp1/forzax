import Link from "next/link";
import { CATS } from "../../lib/articles";
import { ALL, LIVE, LIVE_AT } from "../../lib/news";
import Icon from "../../components/Icon";
import { PageHeader, Chips } from "../../components/ArticleBits";
import LiveSection from "../../components/LiveSection";
import NewsRow from "../../components/NewsRow";
import { RSS_ALTERNATE } from "../../lib/site";

export const metadata = {
  title: "Keşfet",
  description: "Galatasaray haberlerini kategori ve tarihe göre keşfedin.",
  alternates: {
    canonical: "/kesfet",
    languages: { "tr-TR": "/kesfet", "x-default": "/kesfet" },
    types: { "application/rss+xml": RSS_ALTERNATE }
  }
};

export default function ExplorePage() {
  const all = ALL.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
  return (
    <>
      <PageHeader icon="i-grid" title="Keşfet" description="Haberleri kategori ve tarihe göre keşfet." />
      <Chips current="tumu" />
      <LiveSection items={LIVE} at={LIVE_AT} n={5} />
      <div className="exploreg">
        {Object.keys(CATS).map(k => (
          <Link className="exitem" href={"/kategori/" + k} key={k}>
            <span className="ico"><Icon name={CATS[k].ikon} /></span>
            <b>{CATS[k].ad}</b>
            <small>{all.filter(a => a.cat === k).length} haber</small>
          </Link>
        ))}
      </div>
      <div className="section-h"><h2>Tüm haberler</h2></div>
      <div className="card listcard">{all.map(a => <NewsRow key={a.id} a={a} />)}</div>
    </>
  );
}
