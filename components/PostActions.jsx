"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import BookmarkButton from "./BookmarkButton";
import { useApp } from "./Providers";

export default function PostActions({ article, liked = false, onToggleLike }) {
  const { toast } = useApp();
  const [shareOpen, setShareOpen] = useState(false);
  const shareRef = useRef(null);

  useEffect(() => {
    if (!shareOpen) return;
    const onPointerDown = event => {
      if (!shareRef.current?.contains(event.target)) setShareOpen(false);
    };
    const onKey = event => { if (event.key === "Escape") setShareOpen(false); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [shareOpen]);

  const pageUrl = typeof window !== "undefined" ? `${window.location.origin}/haber/${article.id}` : `/haber/${article.id}`;
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(article.title);
  const socialLinks = [
    { label: "X", icon: "i-x", href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
    { label: "Facebook", icon: "i-facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { label: "WhatsApp", icon: "i-whatsapp", href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
    { label: "Telegram", icon: "i-telegram", href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` }
  ];

  const nativeShare = async () => {
    setShareOpen(false);
    try {
      if (navigator.share) await navigator.share({ title: article.title, url: pageUrl });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(pageUrl);
        toast("Bağlantı panoya kopyalandı");
      } else toast("Bağlantıyı adres çubuğundan kopyalayabilirsiniz");
    } catch (_) {}
  };

  const copyLink = async () => {
    setShareOpen(false);
    try {
      await navigator.clipboard.writeText(pageUrl);
      toast("Bağlantı panoya kopyalandı");
    } catch (_) {
      toast("Bağlantıyı adres çubuğundan kopyalayabilirsiniz");
    }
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
      <div className="post-share-wrap" ref={shareRef}>
        <button
          type="button"
          className="iconbtn"
          onClick={() => setShareOpen(prev => !prev)}
          aria-expanded={shareOpen}
          aria-haspopup="menu"
          aria-label="Gönderiyi paylaş"
        >
          <Icon name="i-share" />
        </button>
        {shareOpen && (
          <div className="post-share-menu" role="menu" aria-label="Paylaşım seçenekleri">
            {socialLinks.map(link => (
              <a
                key={link.icon}
                href={link.href}
                target="_blank"
                rel="noopener"
                role="menuitem"
                onClick={() => setShareOpen(false)}
              >
                <Icon name={link.icon} small /> {link.label}
              </a>
            ))}
            <button type="button" role="menuitem" onClick={nativeShare}>
              <Icon name="i-share" small /> Diğer uygulamalar
            </button>
            <button type="button" role="menuitem" onClick={copyLink}>
              <Icon name="i-link" small /> Bağlantıyı kopyala
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
