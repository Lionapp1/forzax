"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { getProfile, subscribeProfile } from "../lib/profile";

export default function StoryRow({ heroes }) {
  const [name, setName] = useState("ForzaX Oyuncusu");
  useEffect(() => {
    const read = () => setName(getProfile().name);
    read();
    return subscribeProfile(read);
  }, []);

  return (
    <div className="story-row" aria-label="Hikâyeler">
      <Link className="story-item-link" href="/profil">
        <span className="story-avatar mine"><span>{name.charAt(0).toLocaleUpperCase("tr")}</span><i className="story-plus" aria-hidden="true">+</i></span>
        <span className="story-label">Hikâyen</span>
      </Link>
      {heroes.map(hero => (
        <Link key={hero.slug} className="story-item-link" href={`/kahraman/${hero.slug}`}>
          <span className="story-avatar" style={{ background: hero.gradient }}>
            {hero.image ? <img src={hero.image} alt="" loading="lazy" /> : <span>{hero.name.charAt(0)}</span>}
          </span>
          <span className="story-label">{hero.name}</span>
        </Link>
      ))}
      <Link className="story-item-link" href="/reels">
        <span className="story-avatar reel"><Icon name="i-play" /></span>
        <span className="story-label">Reels</span>
      </Link>
    </div>
  );
}
