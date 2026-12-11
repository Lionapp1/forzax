"use client";

import Icon from "./Icon";
import BookmarkButton from "./BookmarkButton";
import { useApp } from "./Providers";

export default function PostActions({ article, liked = false, onToggleLike }) {
  const { toast } = useApp();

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
      <button
        type="button"
        className={"iconbtn post-like-btn" + (liked ? " liked" : "")}
        onClick={onToggleLike}
        aria-pressed={liked}
        aria-label={liked ? "Beğeniyi kaldır" : "Gönderiyi beğen"}
      >
        <Icon name="i-heart" />
      </button>
      <BookmarkButton id={article.id} />
      <button type="button" className="iconbtn" onClick={share} aria-label="Gönderiyi paylaş">
        <Icon name="i-share" />
      </button>
    </div>
  );
}
