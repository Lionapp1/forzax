import Link from "next/link";
import { HEROES, ROLES, EMBLEMS, roleLabel } from "../lib/heroes";
import { REELS } from "../lib/reels";
import HeroCard from "../components/HeroCard";
import Icon from "../components/Icon";
import { RSS_ALTERNATE, SITE_DESCRIPTION } from "../lib/site";

export const metadata = {
  title: { absolute: "ForzaX – Mobile Legends Rehberi" },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
    languages: { "tr-TR": "/", "x-default": "/" },
    types: { "application/rss+xml": RSS_ALTERNATE }
  }
};

const ROLE_ICONS = {
  marksman: "i-bolt",
  mage: "i-star",
  assassin: "i-swaps",
  fighter: "i-ball",
  tank: "i-shield",
  support: "i-heart"
};

export default function HomePage() {
  const featured = HEROES.find(hero => hero.slug === "granger") || HEROES[0];
  const popular = HEROES.slice(0, 6);

  return (
    <>
      <section className="hero-spotlight" style={{ background: featured.gradient }} aria-labelledby="spotlight-title">
        <span className="tag">{roleLabel(featured.role)} · Öne çıkan kahraman</span>
        <h1 id="spotlight-title">{featured.name}</h1>
        <p>{featured.title}</p>
        <div className="hero-spotlight-points">
          {featured.strengths.slice(0, 2).map(item => <span key={item}>{item}</span>)}
        </div>
        <Link className="btn solid" href={"/kahraman/" + featured.slug}>Kahraman rehberini gör</Link>
      </section>

      <div className="section-h">
        <h2><Icon name="i-grid" small /> Rollere göre kahramanlar</h2>
        <Link className="link" href="/kahramanlar">Tümü<Icon name="i-chevron" small /></Link>
      </div>
      <div className="exploreg">
        {ROLES.map(role => (
          <Link className="exitem" key={role.id} href={`/kahramanlar?role=${role.id}`}>
            <span className="ico"><Icon name={ROLE_ICONS[role.id]} /></span>
            <b>{role.label}</b>
          </Link>
        ))}
      </div>

      <div className="section-h">
        <h2><Icon name="i-star" small /> Popüler kahramanlar</h2>
        <Link className="link" href="/kahramanlar">Tüm kahramanlar<Icon name="i-chevron" small /></Link>
      </div>
      <div className="hero-grid">
        {popular.map(hero => <HeroCard key={hero.slug} hero={hero} />)}
      </div>

      <div className="section-h">
        <h2><Icon name="i-play" small /> Reels’te öne çıkanlar</h2>
        <Link className="link" href="/reels">Reels’e git<Icon name="i-chevron" small /></Link>
      </div>
      <div className="reel-strip">
        {REELS.slice(0, 4).map(video => (
          <Link key={video.id} className="reel-mini" href={`/reels?v=${video.id}`} aria-label={`${video.title} videosunu aç`}>
            <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="reel-mini-play" aria-hidden="true"><Icon name="i-play" /></span>
          </Link>
        ))}
      </div>

      <div className="section-h">
        <h2><Icon name="i-star" small /> Emblemler</h2>
        <Link className="link" href="/kahramanlar#emblemler">Tümü<Icon name="i-chevron" small /></Link>
      </div>
      <div className="emblem-grid">
        {EMBLEMS.slice(0, 3).map(emblem => (
          <article className="panel emblem-card" key={emblem.id}>
            <div className="ph"><Icon name="i-star" /> {emblem.name}</div>
            <p>{emblem.desc}</p>
            <p className="emblem-talent"><b>{emblem.talent}</b> — {emblem.talentDesc}</p>
          </article>
        ))}
      </div>
    </>
  );
}
