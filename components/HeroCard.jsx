import Link from "next/link";
import { roleLabel } from "../lib/heroes";

export default function HeroCard({ hero }) {
  return (
    <Link className="hero-card" href={"/kahraman/" + hero.slug} aria-label={`${hero.name} rehberi`}>
      <span className="hero-cover" style={{ background: hero.gradient }}>
        {hero.image && <img className="hero-img" src={hero.image} alt="" loading="lazy" />}
        <span className="tag">{roleLabel(hero.role)}</span>
        {!hero.image && <span className="hero-initial" aria-hidden="true">{hero.name.charAt(0)}</span>}
      </span>
      <span className="hero-card-body">
        <b>{hero.name}</b>
        <small>{hero.title}</small>
        <span className="hero-difficulty">Zorluk {"●".repeat(hero.difficulty)}{"○".repeat(3 - hero.difficulty)}</span>
      </span>
    </Link>
  );
}
