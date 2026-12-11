"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Cover, Tag } from "./ArticleBits";
import ArticleBody from "./ArticleBody";
import TimeAgo from "./TimeAgo";
import PostActions from "./PostActions";
import Icon from "./Icon";

const LIKES_KEY = "forzax.postLikes";

export default function PostCard({ article, first = false }) {
  const Heading = first ? "h1" : "h2";
  const [likes, setLikes] = useState([]);
  const [likesLoaded, setLikesLoaded] = useState(false);
  const [expanded, setExpanded] = useState(false);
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

  useEffect(() => () => {
    if (clickTimer.current) clearTimeout(clickTimer.current);
    if (burstTimer.current) clearTimeout(burstTimer.current);
  }, []);

  const toggleLike = (forceLike = false) => {
    setLikes(prev => {
      const has = prev.indexOf(article.id) >= 0;
      if (forceLike && has) return prev;
      return has ? prev.filter(id => id !== article.id) : [...prev, article.id];
    });
  };

  const toggleExpanded = () => setExpanded(prev => !prev);

  const handleMediaClick = () => {
    if (clickTimer.current) return;
    clickTimer.current = setTimeout(() => {
      clickTimer.current = 0;
      toggleExpanded();
    }, 220);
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

  const bodyText = (article.body || []).join(" ");
  const wordCount = bodyText.split(/\s+/).filter(Boolean).length;
  const isLong = wordCount >= 350 || (article.body?.length || 0) >= 4;
  const normalizeText = value => String(value || "").toLocaleLowerCase("tr").replace(/\s+/g, " ").trim();
  const expandedParagraphs = (() => {
    const paragraphs = [...(article.body || [])];
    if (!paragraphs.length) return paragraphs;
    const dekText = normalizeText(article.dek);
    const firstText = normalizeText(paragraphs[0]);
    const overlapsDek = Boolean(dekText && firstText && (
      firstText.startsWith(dekText.slice(0, 80)) || dekText.startsWith(firstText.slice(0, 80))
    ));
    if (overlapsDek) {
      const core = String(article.dek || "").replace(/…\s*$/, "").trim();
      const remainder = paragraphs[0].slice(core.length).trim();
      return remainder.length > 20
        ? [remainder, ...paragraphs.slice(1)]
        : paragraphs.slice(1);
    }
    return paragraphs.length > 1 ? paragraphs.slice(1) : paragraphs;
  })();
  const keyPoints = !article.facts && isLong ? (() => {
    const sentences = text => String(text || "").split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 25);
    const seen = new Set();
    const picks = [];
    for (const sentence of sentences(expandedParagraphs.join(" "))) {
      const key = sentence.toLocaleLowerCase("tr").slice(0, 80);
      if (seen.has(key)) continue;
      seen.add(key);
      picks.push(sentence);
      if (picks.length >= 3) break;
    }
    return picks;
  })() : [];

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
        aria-expanded={expanded}
        aria-label={`${article.title} ${expanded ? "daralt" : "genişlet"}`}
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
          aria-expanded={expanded}
          aria-label={`${article.title} ${expanded ? "daralt" : "genişlet"}`}
          onClick={toggleExpanded}
          onKeyDown={event => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              toggleExpanded();
            }
          }}
        >
          <Heading>{article.title}</Heading>
        </div>
        <p>{article.dek}</p>
        <button type="button" className="post-expand-btn" onClick={toggleExpanded} aria-expanded={expanded}>
          {expanded ? "Daha az göster" : "Devamını gör"} <Icon name="i-chevron" small />
        </button>
        {expanded && (
          <div className="post-expanded">
            {(article.facts || keyPoints.length > 0) && (
              <div className="factbox">
                <div className="ph"><Icon name="i-bolt" small /> Önemli bilgiler</div>
                {article.facts ? (
                  <dl>
                    {article.facts.map((fact, i) => <Fragment key={i}><dt>{fact[0]}</dt><dd>{fact[1]}</dd></Fragment>)}
                  </dl>
                ) : (
                  <ul>
                    {keyPoints.map((point, i) => <li key={i}>{point}</li>)}
                  </ul>
                )}
              </div>
            )}
            <ArticleBody>
              {expandedParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </ArticleBody>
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
          </div>
        )}
      </div>
    </article>
  );
}
