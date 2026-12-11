import Link from "next/link";
import { CATS } from "../../lib/articles";
import { ALL } from "../../lib/news";
import Icon from "../../components/Icon";
import { Chips } from "../../components/ArticleBits";
import NewsRow from "../../components/NewsRow";
import { RSS_ALTERNATE } from "../../lib/site";
import { REELS } from "../../lib/reels";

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
      <form className="searchbox explore-search" action="/arama" method="get" role="search">
        <Icon name="i-search" />
        <input type="search" name="q" placeholder="Haber, oyuncu veya konu ara" aria-label="Haber ara" />
        <button className="iconbtn" type="submit" aria-label="Ara"><Icon name="i-search" /></button>
      </form>
      <Chips current="tumu" />
      <div className="exploreg">
        {Object.keys(CATS).map(k => (
          <Link className="exitem" href={"/kategori/" + k} key={k}>
            <span className="ico"><Icon name={CATS[k].ikon} /></span>
            <b>{CATS[k].ad}</b>
          </Link>
        ))}
      </div>
      <section aria-labelledby="explore-reels-title">
        <div className="section-h">
          <h2 id="explore-reels-title"><Icon name="i-play" small /> Reels’te öne çıkanlar</h2>
          <Link className="link" href="/reels">Tümünü gör<Icon name="i-chevron" small /></Link>
        </div>
        <div className="reel-strip">
          {REELS.slice(0, 6).map(video => (
            <Link key={video.id} className="reel-mini" href={`/reels?v=${video.id}`} aria-label={`${video.title} videosunu aç`}>
              <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
              <span className="reel-mini-play" aria-hidden="true"><Icon name="i-play" /></span>
            </Link>
          ))}
        </div>
      </section>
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
