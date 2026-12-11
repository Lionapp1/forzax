import Link from "next/link";
import { CATS } from "../../lib/articles";
import { ALL } from "../../lib/news";
import Icon from "../../components/Icon";
import { Chips } from "../../components/ArticleBits";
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
      <Chips current="tumu" />
      <div className="exploreg">
        {Object.keys(CATS).map(k => (
          <Link className="exitem" href={"/kategori/" + k} key={k}>
            <span className="ico"><Icon name={CATS[k].ikon} /></span>
            <b>{CATS[k].ad}</b>
          </Link>
        ))}
      </div>
      {Object.keys(CATS).map(k => {
        const items = all.filter(a => a.cat === k).slice(0, 3);
        return (
          <section key={k} aria-labelledby={`explore-${k}-title`}>
            <div className="section-h">
              <h2 id={`explore-${k}-title`}><Icon name={CATS[k].ikon} small /> {CATS[k].ad}</h2>
              <Link className="link" href={"/kategori/" + k}>Tümünü gör<Icon name="i-chevron" small /></Link>
            </div>
            {items.length ? (
              <div className="card listcard">
                {items.map(a => <NewsRow key={a.id} a={a} />)}
              </div>
            ) : (
              <p className="note">Bu kategoride şu an haber yok; yeni haberler düştükçe burada görünecek.</p>
            )}
          </section>
        );
      })}
    </>
  );
}
