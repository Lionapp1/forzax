import Link from "next/link";
import { notFound } from "next/navigation";
import { HEROES, getHero, getEmblem, roleLabel } from "../../../lib/heroes";
import Icon from "../../../components/Icon";

export function generateStaticParams() {
  return HEROES.map(hero => ({ slug: hero.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const hero = getHero(slug);
  if (!hero) return { title: "Kahraman bulunamadı", robots: { index: false, follow: true } };
  const description = `${hero.name} rehberi: yetenekleri, önerilen emblemi, güçlü ve zayıf yönleri ile counterları.`;
  return {
    title: `${hero.name} Rehberi`,
    description,
    alternates: { canonical: `/kahraman/${hero.slug}` },
    openGraph: { type: "article", locale: "tr_TR", title: `${hero.name} Rehberi · ForzaX`, description }
  };
}

function StatBar({ label, value }) {
  return (
    <div className="stat-row-ui">
      <span>{label}</span>
      <span className="stat-track"><i style={{ width: `${value * 20}%` }} /></span>
      <b>{value}/5</b>
    </div>
  );
}

export default async function HeroDetailPage({ params }) {
  const { slug } = await params;
  const hero = getHero(slug);
  if (!hero) notFound();
  const emblem = getEmblem(hero.emblem);
  const counterLinks = hero.counters.map(name => ({
    name,
    slug: HEROES.find(item => item.name === name)?.slug || null
  }));

  return (
    <>
      <Link className="btn hero-back" href="/kahramanlar">‹ Tüm kahramanlar</Link>
      <section className="hero-detail-head" style={{ background: hero.gradient }}>
        {hero.image && <img className="hero-detail-img" src={hero.image} alt="" />}
        <span className="tag">{roleLabel(hero.role)}</span>
        <h1>{hero.name}</h1>
        <p>{hero.title}</p>
        <span className="hero-difficulty light">Zorluk {"●".repeat(hero.difficulty)}{"○".repeat(3 - hero.difficulty)}</span>
      </section>

      <div className="hero-detail-grid">
        <section className="panel" aria-labelledby="hero-stats-title">
          <div className="ph" id="hero-stats-title"><Icon name="i-chart" /> Güçler</div>
          <div className="stat-bars">
            <StatBar label="Hasar" value={hero.stats.damage} />
            <StatBar label="Dayanıklılık" value={hero.stats.durability} />
            <StatBar label="Kontrol" value={hero.stats.control} />
          </div>
        </section>
        <section className="panel" aria-labelledby="hero-emblem-title">
          <div className="ph" id="hero-emblem-title"><Icon name="i-star" /> Önerilen emblem</div>
          <p className="emblem-name">{emblem.name}</p>
          <p>{emblem.desc}</p>
          <p className="emblem-talent"><b>{emblem.talent}</b> — {emblem.talentDesc}</p>
        </section>
      </div>

      {hero.build && (
        <section className="panel hero-section" aria-labelledby="hero-build-title">
          <div className="ph" id="hero-build-title"><Icon name="i-swaps" /> Önerilen build</div>
          <p className="build-line"><b>Savaş büyüsü:</b> {hero.build.spell || "—"}</p>
          <p className="build-line"><b>Emblem dizilimi:</b> {hero.build.emblems.join(" · ") || "—"}</p>
          <div className="counter-chips">
            {hero.build.items.map(item => (
              <Link key={item} className="chip" href={`/esyalar?q=${encodeURIComponent(item)}`}>{item}</Link>
            ))}
          </div>
        </section>
      )}

      <section className="panel hero-section" aria-labelledby="hero-abilities-title">
        <div className="ph" id="hero-abilities-title"><Icon name="i-bolt" /> Yetenekler</div>
        {hero.abilities.map(ability => (
          <div className="ability-row" key={ability.name}>
            <span className="ability-key">{ability.key}</span>
            <div>
              <b>{ability.name}</b>
              <p>{ability.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="hero-detail-grid">
        <section className="panel" aria-labelledby="hero-strengths-title">
          <div className="ph" id="hero-strengths-title"><Icon name="i-check" /> Güçlü yönler</div>
          <ul className="hero-list">
            {hero.strengths.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section className="panel" aria-labelledby="hero-weaknesses-title">
          <div className="ph" id="hero-weaknesses-title"><Icon name="i-x" /> Zayıf yönler</div>
          <ul className="hero-list">
            {hero.weaknesses.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>

      <section className="panel hero-section" aria-labelledby="hero-counters-title">
        <div className="ph" id="hero-counters-title"><Icon name="i-swaps" /> Counterlar</div>
        <div className="counter-chips">
          {counterLinks.map(item => item.slug ? (
            <Link key={item.name} className="chip" href={"/kahraman/" + item.slug}>{item.name}</Link>
          ) : (
            <span key={item.name} className="chip">{item.name}</span>
          ))}
        </div>
        <p className="note">Counter seçimi; takım kompozisyonu ve oyuncunun o anki güç eğrisine göre değişebilir.</p>
      </section>
    </>
  );
}
