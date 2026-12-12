"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PostCard from "./PostCard";
import Icon from "./Icon";

const PAGE = 6;

export default function HomeFeed({ initial, rest }) {
  const router = useRouter();
  const lastRefreshRef = useRef(Date.now());
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastRefreshRef.current < 30000) return;
      lastRefreshRef.current = Date.now();
      router.refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [router]);
  const [items, setItems] = useState(initial);
  const [cursor, setCursor] = useState(PAGE);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      setItems(prev => {
        if (cursor >= rest.length) return prev;
        return [...prev, ...rest.slice(cursor, cursor + PAGE)];
      });
      setCursor(c => c + PAGE);
    }, { rootMargin: "700px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [rest, cursor]);

  const fittings = items;
  return (
    <div className="social-feed">
      {fittings.map((article, index) => (
        <PostCard key={article.id} article={article} first={index === 0} />
      ))}
      {cursor < rest.length ? (
        <div ref={sentinelRef} className="feed-sentinel" aria-hidden="true">
          <span className="reel-spinner dark" />
        </div>
      ) : (
        <Link className="btn feed-more" href="/kesfet">Tüm gündemi gör <Icon name="i-chevron" small /></Link>
      )}
    </div>
  );
}
