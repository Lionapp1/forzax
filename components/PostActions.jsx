"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import BookmarkButton from "./BookmarkButton";
import { useApp } from "./Providers";

const KEY = "forzax.postLikes";

export default function PostActions({ article }) {
  const { toast } = useApp();
  const [likes, setLikes] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const liked = likes.indexOf(article.id) >= 0;

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(parsed)) setLikes(parsed);
    } catch (_) {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(likes)); } catch (_) {}
  }, [loaded, likes]);

  const toggleLike = () => {
    setLikes(prev => liked ? prev.filter(id => id !== article.id) : [...prev, article.id]);
  };

  const share = async () => {
    const data = {
      title: article.title,
      url: `${window.location.origin}/haber/${article.id}`
    };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(data.url);
        toast("Bağlantı panoya kopyalandı");
      } else toast("Bağlantıyı adres çubuğundan kopyalayabilirsiniz");
    } catch (_) {}
  };

  return (
    <div className="post-actions">
      <button type="button" className={"iconbtn post-like-btn" + (liked ? " liked" : "")} onClick={toggleLike} aria-pressed={liked} aria-label={liked ? "Beğeniyi kaldır" : "Gönderiyi beğen"}>
        <Icon name="i-heart" />
      </button>
      <BookmarkButton id={article.id} />
      <button type="button" className="iconbtn" onClick={share} aria-label="Gönderiyi paylaş">
        <Icon name="i-share" />
      </button>
    </div>
  );
}
