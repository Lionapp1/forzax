import Link from "next/link";
import { HEROES, ROLES, EMBLEMS } from "../../lib/heroes";
import HeroCard from "../../components/HeroCard";
import Icon from "../../components/Icon";

export const metadata = {
  title: "Kahramanlar",
  description: "Mobile Legends kahraman rehberleri: roller, yetenekler, emblem önerileri ve counterlar.",
  alternates: { canonical: "/kahramanlar" }
};

export default async function HeroesPage({ searchParams }) {
  const params = await searchParams;
  const role = typeof params.role === "string" ? params.role : "all";
  const q = typeof params.q === "string" ? params.q : "";
  const query = q.trim().toLocaleLowerCase("tr");
  const filtered = HEROES.filter(hero =>
    (role === "all" || hero.role === role) &&
    (!query || `${hero.name} ${hero.title}`.toLocaleLowerCase("tr").includes(query))
  );
  const hrefFor = nextRole => {
    const search = new URLSearchParams();
    if (q.trim()) search.set("q", q.trim());
    if (nextRole !== "all") search.set("role", nextRole);
    const suffix = search.toString();
    return "/kahramanlar" + (suffix ? `?${suffix}` : "");
  };

  return (
    <>
      <form className="searchbox explore-search" action="/kahramanlar" method="get" role="search">
        <Icon name="i-search" />
        <input type="search" name="q" defaultValue={q} placeholder="Kahraman ara: Layla, Granger, Tigreal…" aria-label="Kahraman ara" />
        {role !== "all" && <input type="hidden" name="role" value={role} />}
        <button className="iconbtn" type="submit" aria-label="Ara"><Icon name="i-search" /></button>
      </form>
      <div className="chiprow kesfet-shortcuts" aria-label="Hızlı bağlantılar">
        <Link className="chip on" href="/kahramanlar"><Icon name="i-search" small /> Kahramanlar</Link>
        <Link className="chip" href="/esyalar"><Icon name="i-grid" small /> Eşyalar</Link>
        <Link className="chip" href="/kahramanlar#emblemler"><Icon name="i-star" small /> Emblemler</Link>
        <Link className="chip" href="/sohbet"><Icon name="i-chat" small /> Asistana Sor</Link>
        <Link className="chip" href="/reels"><Icon name="i-play" small /> Reels</Link>
      </div>
      <div className="chiprow" aria-label="Roller">
        <Link className={"chip" + (role === "all" ? " on" : "")} href={hrefFor("all")}><Icon name="i-grid" small /> Tümü</Link>
        {ROLES.map(item => (
          <Link key={item.id} className={"chip" + (role === item.id ? " on" : "")} href={hrefFor(item.id)}>
            <Icon name={item.id === "tank" ? "i-shield" : item.id === "support" ? "i-heart" : item.id === "assassin" ? "i-swaps" : item.id === "mage" ? "i-star" : item.id === "fighter" ? "i-ball" : "i-bolt"} small /> {item.label}
          </Link>
        ))}
      </div>
      {filtered.length ? (
        <div className="hero-grid">
          {filtered.map(hero => <HeroCard key={hero.slug} hero={hero} />)}
        </div>
      ) : (
        <div className="empty">
          <Icon name="i-search" />
          <b>Kahraman bulunamadı</b>
          Farklı bir isim veya rol deneyin.
        </div>
      )}
      <section id="emblemler" aria-labelledby="emblems-title">
        <div className="section-h">
          <h2 id="emblems-title"><Icon name="i-star" small /> Emblemler (Runeler)</h2>
        </div>
        <div className="emblem-grid">
          {EMBLEMS.map(emblem => (
            <article className="panel emblem-card" key={emblem.id}>
              <div className="ph"><Icon name="i-star" /> {emblem.name}</div>
              <p>{emblem.desc}</p>
              <p className="emblem-talent"><b>{emblem.talent}</b> — {emblem.talentDesc}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
