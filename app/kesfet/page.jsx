import Link from "next/link";
import { CATS } from "../../lib/articles";
import { ALL } from "../../lib/news";
import { PLAYERS } from "../../lib/team";
import { WALLPAPERS, wallpaperUrl } from "../../lib/wallpapers";
import Icon from "../../components/Icon";
import { Chips, Cover } from "../../components/ArticleBits";
import NewsRow from "../../components/NewsRow";
import { RSS_ALTERNATE } from "../../lib/site";
import { REELS } from "../../lib/reels";

export const metadata = {
  title: "Keşfet",
  description: "Galatasaray gündemini keşfet: maç, transfer, U19 haberleri, kadro yıldızları, Reels ve duvar kağıtları.",
  alternates: {
    canonical: "/kesfet",
    languages: { "tr-TR": "/kesfet", "x-default": "/kesfet" },
    types: { "application/rss+xml": RSS_ALTERNATE }
  }
};

export default function ExplorePage() {
  const all = [...ALL].sort((a, b) => new Date(b.date) - new Date(a.date));
  const top = all[0];
  const stars = PLAYERS.filter(p => [45, 53, 10, 20, 34, 1].includes(p.no));

  return (
    <>
      <form className="searchbox explore-search" action="/arama" method="get" role="search">
        <Icon name="i-search" />
        <input type="search" name="q" placeholder="Haber, oyuncu veya konu ara" aria-label="Haber ara" />
        <button className="iconbtn" type="submit" aria-label="Ara"><Icon name="i-search" /></button>
      </form>
      <Chips current="tumu" />

      {top && (
        <Link className="explore-top" href={`/haber/${top.id}`} aria-label={`Günün haberi: ${top.title}`}>
          <Cover a={top} className="explore-top-cover" />
          <span className="explore-top-text">
            <span className="tag">{top.badge || CATS[top.cat]?.ad || "Gündem"}</span>
            <b>{top.title}</b>
            <small>{top.dek}</small>
          </span>
        </Link>
      )}

      <div className="exploreg">
        {Object.keys(CATS).map(k => (
          <Link className="exitem" href={"/kategori/" + k} key={k}>
            <span className="ico"><Icon name={CATS[k].ikon} /></span>
            <b>{CATS[k].ad}</b>
          </Link>
        ))}
        <Link className="exitem" href="/kadro">
          <span className="ico"><Icon name="i-shield" /></span>
          <b>Kadro</b>
        </Link>
        <Link className="exitem" href="/duvar-kagitlari">
          <span className="ico"><Icon name="i-image" /></span>
          <b>Duvar Kağıtları</b>
        </Link>
      </div>

      <section aria-labelledby="explore-stars-title">
        <div className="section-h">
          <h2 id="explore-stars-title"><Icon name="i-star" small /> Yıldızlarımız</h2>
          <Link className="link" href="/kadro">Tam kadro<Icon name="i-chevron" small /></Link>
        </div>
        <div className="person-row">
          {stars.map(p => (
            <Link key={p.no} className="person-card" href="/kadro">
              <span className="person-photo">
                {p.photo ? <img src={p.photo} alt="" loading="lazy" decoding="async" /> : p.name.charAt(0)}
              </span>
              <span className="person-name">{p.name}</span>
              <small>#{p.no} · {p.pos}</small>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="explore-reels-title">
        <div className="section-h">
          <h2 id="explore-reels-title"><Icon name="i-play" small /> Reels’te öne çıkanlar</h2>
          <Link className="link" href="/reels">Tümünü gör<Icon name="i-chevron" small /></Link>
        </div>
        <div className="reel-strip">
          {REELS.slice(0, 6).map(video => (
            <Link key={video.id} className="reel-mini" href={`/reels?v=${video.id}`} aria-label={`${video.title} videosunu aç`}>
              <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
              <span className="reel-mini-play" aria-hidden="true"><Icon name="i-play" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="explore-wp-title">
        <div className="section-h">
          <h2 id="explore-wp-title"><Icon name="i-image" small /> Duvar kağıtları</h2>
          <Link className="link" href="/duvar-kagitlari">Tümü<Icon name="i-chevron" small /></Link>
        </div>
        <div className="wp-strip">
          {WALLPAPERS.slice(0, 4).map(item => (
            <Link key={item.file} className="wp-strip-item" href="/duvar-kagitlari" aria-label={`${item.label} duvar kağıtlarını gör`}>
              <img src={wallpaperUrl(item.file, 600)} alt="" loading="lazy" decoding="async" />
              <span>{item.label}</span>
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
