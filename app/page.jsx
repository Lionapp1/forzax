import { Fragment } from "react";
import Link from "next/link";
import { ALL, toStoryArticle } from "../lib/news";
import { PLAYERS, STAFF, MANAGEMENT } from "../lib/team";
import { REELS } from "../lib/reels";
import FixturesPanel from "../components/FixturesPanel";
import MatchCountdown from "../components/MatchCountdown";
import Stories from "../components/Stories";
import PostCard from "../components/PostCard";
import Icon from "../components/Icon";
import { RSS_ALTERNATE } from "../lib/site";

export const metadata = {
  title: { absolute: "ForzaX – Galatasaray Haberleri" },
  description:
    "Galatasaray A takımı ve U19 futbol haberleri; kadro, teknik heyet, yönetim, maçlar ve Reels videolarıyla.",
  alternates: {
    canonical: "/",
    languages: { "tr-TR": "/", "x-default": "/" },
    types: { "application/rss+xml": RSS_ALTERNATE }
  }
};

function PersonCard({ photo, name, sub, href }) {
  const inner = (
    <>
      <span className="person-photo" aria-hidden="true">
        {photo ? <img src={photo} alt="" loading="lazy" decoding="async" /> : name.charAt(0)}
      </span>
      <span className="person-name">{name}</span>
      <small>{sub}</small>
    </>
  );
  return href ? (
    <Link className="person-card" href={href}>{inner}</Link>
  ) : (
    <div className="person-card">{inner}</div>
  );
}

export default function HomePage() {
  const feed = [...ALL].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  const stars = PLAYERS.filter(p => [45, 53, 10, 20, 34, 1, 23, 42].includes(p.no));
  const okan = STAFF[0];
  const president = MANAGEMENT[0];

  return (
    <>
      <Stories articles={ALL.map(toStoryArticle)} />

      <section className="club-strip" aria-labelledby="club-strip-title">
        <h2 id="club-strip-title" className="sr-only">Teknik direktör ve başkan</h2>
        <Link className="club-hero-card" href="/kadro#teknik-heyet">
          <span className="club-hero-photo">
            {okan.photo ? <img src={okan.photo} alt="" loading="lazy" decoding="async" /> : "OB"}
          </span>
          <span className="club-hero-text">
            <small>Teknik Direktör</small>
            <b>Okan Buruk</b>
          </span>
        </Link>
        <Link className="club-hero-card" href="/kadro#yonetim">
          <span className="club-hero-photo">
            {president.photo ? <img src={president.photo} alt="" loading="lazy" decoding="async" /> : "DÖ"}
          </span>
          <span className="club-hero-text">
            <small>Başkan</small>
            <b>Dursun Özbek</b>
          </span>
        </Link>
      </section>

      <MatchCountdown href={ALL.find(a => /eyüpspor/i.test(a.title)) ? "/haber/" + ALL.find(a => /eyüpspor/i.test(a.title)).id : "/kesfet"} />

      <div className="social-feed">
        {feed.map((article, index) => (
          <Fragment key={article.id}>
            {index === 3 && <FixturesPanel />}
            {index === 5 && (
              <section className="feed-kadro" aria-labelledby="feed-kadro-title">
                <div className="section-h compact">
                  <h2 id="feed-kadro-title"><Icon name="i-shield" small /> Takımımızın yıldızları</h2>
                  <Link className="link" href="/kadro">Tam kadro<Icon name="i-chevron" small /></Link>
                </div>
                <div className="person-row">
                  {stars.map(p => (
                    <PersonCard
                      key={p.no}
                      photo={p.photo}
                      name={p.name}
                      sub={`#${p.no} · ${p.pos}`}
                      href="/kadro"
                    />
                  ))}
                </div>
              </section>
            )}
            <PostCard article={article} first={index === 0} />
          </Fragment>
        ))}
        <Link className="btn feed-more" href="/kesfet">Tüm gündemi gör <Icon name="i-chevron" small /></Link>
      </div>

      <section aria-labelledby="home-reels-title">
        <div className="section-h">
          <h2 id="home-reels-title"><Icon name="i-play" small /> Reels: marşlar ve özetler</h2>
          <Link className="link" href="/reels">Tümü<Icon name="i-chevron" small /></Link>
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

      <section aria-labelledby="home-mgmt-title">
        <div className="section-h">
          <h2 id="home-mgmt-title"><Icon name="i-user" small /> Yönetim</h2>
          <Link className="link" href="/kadro#yonetim">Tümü<Icon name="i-chevron" small /></Link>
        </div>
        <div className="person-row">
          {MANAGEMENT.map(m => (
            <PersonCard key={m.name} photo={m.photo} name={m.name} sub={m.role} href="/kadro#yonetim" />
          ))}
        </div>
      </section>
    </>
  );
}
