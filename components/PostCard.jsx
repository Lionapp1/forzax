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
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const clickTimer = useRef(0);
  const burstTimer = useRef(0);
  const dragStartY = useRef(null);
  const liked = likes.indexOf(article.id) >= 0;

  const closeDetail = () => {
    setDetailOpen(false);
    setDragY(0);
    setDragging(false);
    dragStartY.current = null;
  };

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

  useEffect(() => () => {
    if (clickTimer.current) clearTimeout(clickTimer.current);
    if (burstTimer.current) clearTimeout(burstTimer.current);
  }, []);

  useEffect(() => {
    if (!detailOpen) return;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const scrollY = window.scrollY;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const onKey = event => { if (event.key === "Escape") closeDetail(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", onKey);
      window.scrollTo(0, scrollY);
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

  const startDrag = event => {
    if (event.target.closest?.("button, a, input, textarea, select")) return;
    if (event.currentTarget.scrollTop > 0) return;
    dragStartY.current = event.clientY;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const moveDrag = event => {
    if (dragStartY.current == null) return;
    const nextY = event.clientY - dragStartY.current;
    if (nextY > 6) {
      setDragging(true);
      setDragY(nextY);
    }
  };
  const endDrag = () => {
    if (dragStartY.current == null) return;
    const shouldClose = dragY > 110;
    dragStartY.current = null;
    setDragging(false);
    setDragY(0);
    if (shouldClose) closeDetail();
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
        <div className="post-detail-backdrop" onClick={event => { if (event.target === event.currentTarget) closeDetail(); }}>
          <section
            className="post-detail"
            role="dialog"
            aria-modal="true"
            aria-label={article.title}
            style={{ transform: dragY ? `translateY(${dragY}px)` : undefined, transition: dragging ? "none" : undefined }}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <div className="post-detail-grab" aria-hidden="true">
              <span />
            </div>
            <header className="post-head post-detail-head">
              <span className="post-avatar" aria-hidden="true">FX</span>
              <span className="post-author">
                <b>ForzaX</b>
                <small>{article.source ? `${article.source} · ` : ""}{detailDate}</small>
              </span>
              <button type="button" className="iconbtn" onClick={closeDetail} aria-label="Detayı kapat">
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
              <Link className="btn solid post-open-article" href={"/haber/" + article.id} onClick={closeDetail}>
                Haberi aç
              </Link>
            </div>
          </section>
        </div>
      )}
    </article>
  );
}
