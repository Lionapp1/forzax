"use client";

import { useRef, useState } from "react";
import Icon from "./Icon";

export default function VideoReels({ videos }) {
  const [active, setActive] = useState(0);
  const [startedId, setStartedId] = useState(null);
  const feedRef = useRef(null);
  const rafRef = useRef(0);

  const onScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const feed = feedRef.current;
      if (!feed || !feed.clientHeight) return;
      setActive(Math.min(videos.length - 1, Math.max(0, Math.round(feed.scrollTop / feed.clientHeight))));
    });
  };

  return (
    <div className="reels-feed" ref={feedRef} onScroll={onScroll} aria-label="Reels videoları">
      {videos.map((video, index) => {
        const started = startedId === video.id;
        return (
          <section className="reel-slide" key={video.id} aria-label={video.title}>
            <div className="reel-video-wrap">
              {started ? (
                <iframe
                  title={video.title}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&mute=0&loop=1&playlist=${video.id}&controls=1&playsinline=1&rel=0&modestbranding=1`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="reel-poster"
                  onClick={() => setStartedId(video.id)}
                  aria-label={`${video.title} videosunu oynat`}
                >
                  <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
                  <span className="reel-play" aria-hidden="true"><Icon name="i-play" /></span>
                </button>
              )}
            </div>
            <div className="reel-overlay">
              <div className="reel-info">
                <span className="tag">{video.tag}</span>
                <h2>{video.title}</h2>
              </div>
            </div>
            {index === 0 && !started && <div className="reel-hint" aria-hidden="true">Kaydırmak için yukarı kaydır</div>}
          </section>
        );
      })}
    </div>
  );
}
