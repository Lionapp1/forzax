"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Cover, Tag } from "./ArticleBits";
import TimeAgo from "./TimeAgo";
import PostActions from "./PostActions";
import Icon from "./Icon";

const LIKES_KEY = "forzax.postLikes";

export default function PostCard({ article, first = false }) {
  const Heading = first ? "h1" : "h2";
  const [likes, setLikes] = useState([]);
  const [likesLoaded, setLikesLoaded] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [burst, setBurst] = useState(false);
  const clickTimer = useRef(0);
  const burstTimer = useRef(0);
  const liked = likes.indexOf(article.id) >= 0;

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LIKES_KEY) || "[]");
      if (Array.isArray(parsed)) setLikes(parsed);
    } catch (_) {}
    setLikesLoaded(true);
  }, []);

  useEffect(() => {
    if (!likesLoaded) return;
    try { localStorage.setItem(LIKES_KEY, JSON.stringify(likes)); } catch (_) {}
  }, [likes, likesLoaded]);

  useEffect(() => {
    if (!detailOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = event => { if (event.key === "Escape") setDetailOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      if (clickTimer.current) clearTimeout(clickTimer.current);
      if (burstTimer.current) clearTimeout(burstTimer.current);
    };
  }, [detailOpen]);

  const toggleLike = (forceLike = false) => {
    setLikes(prev => {
      const has = prev.indexOf(article.id) >= 0;
      if (forceLike && has) return prev;
      return has ? prev.filter(id => id !== article.id) : [...prev, article.id];
    });
  };

  const handleMediaClick = () => {
    if (clickTimer.current) return;
    clickTimer.current = setTimeout(() => {
      clickTimer.current = 0;
      setDetailOpen(true);
    }, 260);
  };

  const handleMediaDoubleClick = () => {
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = 0;
    }
    toggleLike(true);
    setBurst(true);
    if (burstTimer.current) clearTimeout(burstTimer.current);
    burstTimer.current = setTimeout(() => setBurst(false), 650);
  };

  const detailDate = Number.isNaN(new Date(article.date).getTime())
    ? ""
    : new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(article.date));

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
      <button
        type="button"
        className="post-media post-media-btn"
        onClick={handleMediaClick}
        onDoubleClick={handleMediaDoubleClick}
        aria-label={`${article.title} gönderi detayını aç`}
      >
        <Cover a={article} />
        {burst && (
          <span className="heart-burst" aria-hidden="true"><Icon name="i-heart" /></span>
        )}
      </button>
      <div className="post-body">
        <PostActions article={article} liked={liked} onToggleLike={() => toggleLike(false)} />
        <div
          className="post-title-link"
          role="button"
          tabIndex={0}
          aria-label={`${article.title} gönderi detayını aç`}
          onClick={() => setDetailOpen(true)}
          onKeyDown={event => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setDetailOpen(true);
            }
          }}
        >
          <Heading>{article.title}</Heading>
        </div>
        <p>{article.dek}</p>
      </div>

      {detailOpen && (
        <div className="post-detail-backdrop" onClick={event => { if (event.target === event.currentTarget) setDetailOpen(false); }}>
          <section className="post-detail" role="dialog" aria-modal="true" aria-label={article.title}>
            <header className="post-head post-detail-head">
              <span className="post-avatar" aria-hidden="true">FX</span>
              <span className="post-author">
                <b>ForzaX</b>
                <small>{article.source ? `${article.source} · ` : ""}{detailDate}</small>
              </span>
              <button type="button" className="iconbtn" onClick={() => setDetailOpen(false)} aria-label="Detayı kapat">
                <Icon name="i-x" />
              </button>
            </header>
            <div className="post-media post-detail-media">
              <Cover a={article} />
            </div>
            <div className="post-detail-body">
              <PostActions article={article} liked={liked} onToggleLike={() => toggleLike(false)} />
              <h2>{article.title}</h2>
              <p>{article.dek}</p>
              {article.sources?.length > 0 && (
                <div className="post-sources">
                  <b>Kaynaklar</b>
                  <ul>
                    {article.sources.map((source, index) => (
                      <li key={index}><a href={source[1]} target="_blank" rel="noopener">{source[0]}</a></li>
                    ))}
                  </ul>
                </div>
              )}
              <Link className="btn solid post-open-article" href={"/haber/" + article.id} onClick={() => setDetailOpen(false)}>
                Haberi aç
              </Link>
            </div>
          </section>
        </div>
      )}
    </article>
  );
}
