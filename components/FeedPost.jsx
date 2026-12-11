"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { useApp } from "./Providers";
import { roleLabel } from "../lib/heroes";

const LIKES_KEY = "forzax.postLikes";

function seedCount(slug, salt) {
  let h = 7;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) % 9973;
  return 120 + (h % 880) + salt;
}

export default function FeedPost({ hero }) {
  const { has, toggle, toast } = useApp();
  const [liked, setLiked] = useState(false);
  const saved = has(hero.slug);

  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem(LIKES_KEY) || "[]");
      setLiked(Array.isArray(list) && list.includes(hero.slug));
    } catch (_) {}
  }, [hero.slug]);

  const likeCount = seedCount(hero.slug, 0) + (liked ? 1 : 0);
  const commentCount = seedCount(hero.slug, 40);

  function toggleLike() {
    const next = !liked;
    setLiked(next);
    try {
      const list = JSON.parse(localStorage.getItem(LIKES_KEY) || "[]");
      const arr = Array.isArray(list) ? list : [];
      localStorage.setItem(LIKES_KEY, JSON.stringify(next ? [...arr, hero.slug] : arr.filter(id => id !== hero.slug)));
    } catch (_) {}
  }

  async function share() {
    const url = `${location.origin}/kahraman/${hero.slug}`;
    try {
      if (navigator.share) { await navigator.share({ title: `${hero.name} rehberi`, url }); return; }
      await navigator.clipboard.writeText(url);
      toast("Bağlantı kopyalandı");
    } catch (_) {}
  }

  return (
    <article className="feed-post">
      <div className="feed-head">
        <Link className="feed-avatar" href={`/kahraman/${hero.slug}`} style={{ background: hero.gradient }} aria-label={`${hero.name} rehberi`}>
          {hero.image ? <img src={hero.image} alt="" loading="lazy" /> : hero.name.charAt(0)}
        </Link>
        <div className="feed-head-text">
          <Link href={`/kahraman/${hero.slug}`} className="feed-name">{hero.name}</Link>
          <span>@{hero.slug.replaceAll("-", "")} · {roleLabel(hero.role)}{hero.title ? ` · ${hero.title}` : ""}</span>
        </div>
        <span className="tag">{roleLabel(hero.role)}</span>
      </div>

      <p className="feed-text">
        {hero.strengths.slice(0, 2).join(". ")}. {hero.weaknesses[0] ? `Dikkat: ${hero.weaknesses[0]}.` : ""}
      </p>

      <Link className="feed-media" href={`/kahraman/${hero.slug}`} style={{ background: hero.gradient }} aria-label={`${hero.name} rehberini aç`}>
        {hero.image && <img src={hero.image} alt="" loading="lazy" />}
        <span className="feed-media-cap">
          <b>{hero.name}</b>
          <small>Hasar {hero.stats.damage}/5 · Dayanıklılık {hero.stats.durability}/5 · Kontrol {hero.stats.control}/5</small>
        </span>
      </Link>

      <div className="feed-actions">
        <button type="button" className={"feed-action" + (liked ? " liked" : "")} onClick={toggleLike} aria-pressed={liked} aria-label="Beğen">
          <Icon name="i-heart" /> {likeCount}
        </button>
        <Link className="feed-action" href="/sohbet" aria-label="Asistana sor">
          <Icon name="i-comment" /> {commentCount}
        </Link>
        <button type="button" className="feed-action" onClick={share} aria-label="Paylaş">
          <Icon name="i-share" />
        </button>
        <button
          type="button"
          className="feed-action right"
          onClick={() => toggle(`hero:${hero.slug}`)}
          aria-pressed={saved}
          aria-label={saved ? "Kaydedildi, kaldırmak için dokun" : "Kaydet"}
        >
          <Icon name={saved ? "i-bookmark-f" : "i-bookmark"} />
        </button>
      </div>
    </article>
  );
}
