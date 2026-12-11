"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cover, Tag } from "./ArticleBits";
import TimeAgo from "./TimeAgo";
import PostActions from "./PostActions";
import Icon from "./Icon";

const LIKES_KEY = "forzax.postLikes";

export default function PostCard({ article, first = false }) {
  const Heading = first ? "h1" : "h2";
  const [likes, setLikes] = useState([]);
  const [likesLoaded, setLikesLoaded] = useState(false);
  const liked = likes.indexOf(article.id) >= 0;
  const href = `/haber/${article.id}`;

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LIKES_KEY) || "[]");
      if (Array.isArray(parsed)) setLikes(parsed);
    } catch (_) {}
    setLikesLoaded(true);
  }, [article.id]);

  useEffect(() => {
    if (!likesLoaded) return;
    try { localStorage.setItem(LIKES_KEY, JSON.stringify(likes)); } catch (_) {}
  }, [likes, likesLoaded]);

  const toggleLike = () => {
    setLikes(prev => (prev.includes(article.id) ? prev.filter(id => id !== article.id) : [...prev, article.id]));
  };

  return (
    <article className="post-card">
      <header className="post-head">
        <span className="post-avatar" aria-hidden="true">FX</span>
        <span className="post-author">
          <b>ForzaX</b>
          <small>{article.source ? `${article.source} · ` : ""}<TimeAgo date={article.date} /></small>
        </span>
        <Tag a={article} />
      </header>

      <Link className="post-media post-media-link" href={href} prefetch aria-label={`${article.title} haberini oku`}>
        <Cover a={article} />
      </Link>

      <div className="post-body">
        <PostActions article={article} liked={liked} onToggleLike={toggleLike} />
        <Heading className="post-title">
          <Link href={href}>{article.title}</Link>
        </Heading>
        {article.dek && <p className="post-dek">{article.dek}</p>}
        <Link className="post-readmore" href={href}>
          Haberi oku <Icon name="i-chevron" small />
        </Link>
      </div>
    </article>
  );
}
