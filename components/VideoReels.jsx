"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { useApp } from "./Providers";

export default function VideoReels({ videos }) {
  const { toast } = useApp();
  const [active, setActive] = useState(0);
  const [likes, setLikes] = useState([]);
  const [likesLoaded, setLikesLoaded] = useState(false);
  const feedRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("forzax.reelLikes") || "[]");
      if (Array.isArray(parsed)) setLikes(parsed);
    } catch (_) {}
    setLikesLoaded(true);
  }, []);

  useEffect(() => {
    if (!likesLoaded) return;
    try { localStorage.setItem("forzax.reelLikes", JSON.stringify(likes)); } catch (_) {}
  }, [likes, likesLoaded]);

  const onScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const feed = feedRef.current;
      if (!feed || !feed.clientHeight) return;
      setActive(Math.min(videos.length - 1, Math.max(0, Math.round(feed.scrollTop / feed.clientHeight))));
    });
  };

  const toggleLike = id => {
    setLikes(prev => prev.indexOf(id) >= 0 ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const shareVideo = async video => {
    const url = `https://www.youtube.com/watch?v=${video.id}`;
    try {
      if (navigator.share) await navigator.share({ title: video.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast("Video bağlantısı kopyalandı");
      }
    } catch (_) {}
  };

  return (
    <div className="reels-feed" ref={feedRef} onScroll={onScroll} aria-label="Reels videoları">
      {videos.map((video, index) => {
        const nearActive = Math.abs(index - active) <= 1;
        const liked = likes.indexOf(video.id) >= 0;
        return (
          <section className="reel-slide" key={video.id} aria-label={video.title}>
            <div className="reel-video-wrap">
              {nearActive ? (
                <iframe
                  title={video.title}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=${index === active ? 1 : 0}&mute=1&loop=1&playlist=${video.id}&controls=0&playsinline=1&rel=0&modestbranding=1`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  loading={index === active ? "eager" : "lazy"
                  }
                />
              ) : (
                <div className="reel-placeholder" aria-hidden="true"><Icon name="i-play" /><span>Video yükleniyor</span></div>
              )}
            </div>
            <div className="reel-overlay">
              <div className="reel-info">
                <span className="tag">{video.tag}</span>
                <h2>{video.title}</h2>
                <div className="reel-actions-row">
                  <Link className="btn solid" href={video.href}>Habere git</Link>
                  <a className="btn" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener">YouTube’da aç</a>
                </div>
              </div>
              <div className="reel-side-actions">
                <button type="button" className={"reel-action" + (liked ? " liked" : "")} onClick={() => toggleLike(video.id)} aria-pressed={liked} aria-label={liked ? "Beğeniyi kaldır" : "Videoyu beğen"}>
                  <Icon name="i-heart" /><span>{liked ? "Beğenildi" : "Beğen"}</span>
                </button>
                <button type="button" className="reel-action" onClick={() => shareVideo(video)} aria-label="Videoyu paylaş">
                  <Icon name="i-share" /><span>Paylaş</span>
                </button>
              </div>
            </div>
            {index === 0 && <div className="reel-hint" aria-hidden="true">Kaydırmak için yukarı kaydır</div>}
          </section>
        );
      })}
    </div>
  );
}
